'use strict';

/**
 * Strongroom vault loader.
 *
 * A project keeps two lines in its .env:
 *
 *   VAULT_URL=https://vault.example.com
 *   VAULT_TOKEN=vlt_prod_…
 *
 * and calls `loadSecrets()` before anything reads configuration. Everything
 * else arrives from the vault into process.env, in memory only.
 *
 * The token never travels. Two keys are derived from it here: an auth key,
 * which is what the vault sees, and a wrap key, which opens this
 * environment's key and never leaves this process. The vault answers with
 * ciphertext, and decryption happens below. So the vault server cannot read
 * your secrets even while it is serving them.
 *
 * Deliberately dependency-free: Node's own crypto and fetch, nothing else, so
 * there is nothing to audit but this file. Node 18 or later.
 *
 * Nothing here logs. Errors name what went wrong and never contain the token,
 * a derived key, or a value.
 */

const crypto = require('node:crypto');

const TOKEN_PATTERN = /^vlt_(dev|staging|prod)_([A-Za-z0-9_-]{43})$/;
const NAME_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/;
const KDF_SALT = Buffer.from('srm/envtoken/v1', 'utf8');
const KEY_BYTES = 32;

// The envelope format shared with src/lib/crypto/envelope.ts.
const ENVELOPE_VERSION = 1;
const ALG_AES256GCM = 3;
const IV_BYTES = 12;
const TAG_BYTES = 16;

class VaultError extends Error {
  constructor(message, extra = {}) {
    super(message);
    this.name = 'VaultError';
    this.status = extra.status;
    this.code = extra.code;
  }
}

function parseToken(token) {
  const match = TOKEN_PATTERN.exec(String(token).trim());
  if (!match) {
    throw new VaultError(
      'VAULT_TOKEN is not a project token. It should look like vlt_prod_ followed by 43 characters.',
      { code: 'BAD_TOKEN' },
    );
  }
  return { environment: match[1], secret: Buffer.from(match[2], 'base64url') };
}

function deriveKeys(secret) {
  return {
    authKey: Buffer.from(crypto.hkdfSync('sha256', secret, KDF_SALT, 'auth', KEY_BYTES)),
    wrapKey: Buffer.from(crypto.hkdfSync('sha256', secret, KDF_SALT, 'wrap', KEY_BYTES)),
  };
}

function isLoopback(hostname) {
  return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]';
}

/**
 * The vault's base URL, refusing plain http anywhere but this machine.
 *
 * Over http the auth key could be read off the wire and replayed. It still
 * would not decrypt anything, but it would let someone else fetch the
 * ciphertext and make your audit log lie about who read it.
 */
function baseUrl(raw) {
  let url;
  try {
    url = new URL(String(raw).trim());
  } catch {
    throw new VaultError('VAULT_URL is not a valid URL.', { code: 'BAD_URL' });
  }
  if (url.username || url.password) {
    throw new VaultError('VAULT_URL must not contain a username or password.', { code: 'BAD_URL' });
  }
  if (url.protocol !== 'https:' && !(url.protocol === 'http:' && isLoopback(url.hostname))) {
    throw new VaultError(
      `VAULT_URL must use https:// (plain http is accepted only for localhost), got ${url.protocol}//${url.host}`,
      { code: 'BAD_URL' },
    );
  }
  return `${url.origin}${url.pathname.replace(/\/+$/, '')}`;
}

/** Open an AES-256-GCM envelope: [version][alg][iv 12][ciphertext][tag 16]. */
function open(key, packed, aad, what) {
  const raw = Buffer.from(String(packed), 'base64url');
  if (
    raw.length < 2 + IV_BYTES + TAG_BYTES ||
    raw[0] !== ENVELOPE_VERSION ||
    raw[1] !== ALG_AES256GCM
  ) {
    throw new VaultError(`${what} is not in a format this loader understands.`, { code: 'BAD_ENVELOPE' });
  }
  const iv = raw.subarray(2, 2 + IV_BYTES);
  const tag = raw.subarray(raw.length - TAG_BYTES);
  const body = raw.subarray(2 + IV_BYTES, raw.length - TAG_BYTES);
  try {
    const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv, { authTagLength: TAG_BYTES });
    decipher.setAAD(Buffer.from(aad, 'utf8'));
    decipher.setAuthTag(tag);
    return Buffer.concat([decipher.update(body), decipher.final()]);
  } catch {
    // One message for a wrong key, a tampered value and a relocated one.
    throw new VaultError(
      `${what} failed to decrypt. The token may be for a different project, or the value was altered.`,
      { code: 'DECRYPT_FAILED' },
    );
  }
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function describeStatus(status, host) {
  switch (status) {
    case 400:
      return 'The vault rejected the request as malformed. Is this loader up to date?';
    case 401:
      return 'The vault refused VAULT_TOKEN: it is revoked, expired, or was never issued.';
    case 403:
      return 'This token is restricted to other addresses. Check its allow-list against the address this host connects from.';
    case 404:
      return `There is no vault API at ${host}. Check VAULT_URL.`;
    case 409:
      return 'This token predates a key rotation and can no longer open its environment. Issue a new one.';
    case 429:
      return 'The vault is rate-limiting this token or address. Try again shortly.';
    default:
      return `The vault answered ${status}.`;
  }
}

async function request(url, bearer, options) {
  const fetchImpl = options.fetch ?? globalThis.fetch;
  if (typeof fetchImpl !== 'function') {
    throw new VaultError('No fetch implementation is available. Node 18 or later is required.');
  }
  const retries = options.retries ?? 2;
  const timeoutMs = options.timeoutMs ?? 10_000;
  const host = new URL(url).host;

  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    if (attempt > 0) await sleep(Math.min(500 * 3 ** (attempt - 1), 5_000));

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    let res;
    try {
      res = await fetchImpl(url, {
        method: 'GET',
        headers: { authorization: `Bearer ${bearer}`, accept: 'application/json' },
        signal: controller.signal,
        redirect: 'error',
      });
    } catch (err) {
      lastError = new VaultError(
        controller.signal.aborted
          ? `The vault at ${host} did not answer within ${timeoutMs} ms.`
          : `Could not reach the vault at ${host}.`,
        { code: 'UNREACHABLE' },
      );
      lastError.cause = err;
      continue;
    } finally {
      clearTimeout(timer);
    }

    if (res.ok) {
      try {
        return await res.json();
      } catch {
        throw new VaultError('The vault sent a response that is not JSON.', { code: 'BAD_RESPONSE' });
      }
    }

    lastError = new VaultError(describeStatus(res.status, host), { status: res.status, code: 'HTTP' });
    // Worth another try: the vault restarting, or a proxy in between.
    if (res.status !== 429 && res.status < 500) break;
  }
  throw lastError;
}

function hasKeyShape(entry) {
  return Boolean(
    entry &&
      typeof entry === 'object' &&
      entry.project &&
      typeof entry.project.id === 'string' &&
      typeof entry.project.name === 'string' &&
      Number.isInteger(entry.keyGeneration) &&
      typeof entry.wrappedEnvKey === 'string' &&
      Array.isArray(entry.secrets),
  );
}

function assertShape(body) {
  const ok =
    hasKeyShape(body) &&
    typeof body.environment === 'string' &&
    // Older vaults send no `shared`; newer ones always send an array.
    (body.shared === undefined || Array.isArray(body.shared));
  if (!ok) throw new VaultError('The vault response is missing fields.', { code: 'BAD_RESPONSE' });
}

/**
 * Open one key-and-values block: the project's own, or one shared set's.
 * `projectId` is whichever project encrypted it, and is in every AAD.
 */
function openBlock(wrapKey, block, projectId, environment, tokenHash, label, values) {
  const generation = block.keyGeneration;
  const envKey = open(
    wrapKey,
    block.wrappedEnvKey,
    `srm/envkey-token/v1|${projectId}|${environment}|${generation}|${tokenHash}`,
    label ? `The key of the shared set "${label}"` : 'The environment key',
  );
  try {
    if (envKey.length !== KEY_BYTES) {
      throw new VaultError('The environment key has the wrong length.', { code: 'BAD_ENVELOPE' });
    }
    const names = [];
    for (const entry of block.secrets) {
      if (!entry || typeof entry.name !== 'string' || !NAME_PATTERN.test(entry.name)) {
        throw new VaultError('The vault sent a variable with an invalid name.', { code: 'BAD_RESPONSE' });
      }
      values[entry.name] = open(
        envKey,
        entry.value,
        `srm/envsecret/v1|${projectId}|${environment}|${entry.name}|${generation}`,
        label ? `${entry.name} (shared set "${label}")` : entry.name,
      ).toString('utf8');
      names.push(entry.name);
    }
    return names;
  } finally {
    envKey.fill(0);
  }
}

/**
 * Fetch and decrypt this token's variables, without touching process.env.
 *
 * Returns `{ project, environment, values, shared }`, where `values` maps each
 * name to its plaintext and `shared` lists the shared sets that contributed,
 * with the names each one supplied. Prefer `loadSecrets` unless you need the
 * values somewhere other than the environment.
 *
 * Shared sets are applied first, in the order they were linked, and the
 * project's own values last — so on a name both define, the project wins.
 */
async function fetchSecrets(options = {}) {
  const rawUrl = options.url ?? process.env.VAULT_URL;
  const rawToken = options.token ?? process.env.VAULT_TOKEN;
  if (!rawUrl) throw new VaultError('VAULT_URL is not set.', { code: 'NOT_CONFIGURED' });
  if (!rawToken) throw new VaultError('VAULT_TOKEN is not set.', { code: 'NOT_CONFIGURED' });

  const base = baseUrl(rawUrl);
  const { environment, secret } = parseToken(rawToken);
  const { authKey, wrapKey } = deriveKeys(secret);
  secret.fill(0);

  const tokenHash = crypto.createHash('sha256').update(authKey).digest('hex');
  let body;
  try {
    body = await request(`${base}/v1/secrets`, authKey.toString('base64url'), options);
  } catch (err) {
    wrapKey.fill(0);
    throw err;
  } finally {
    authKey.fill(0);
  }

  try {
    assertShape(body);
    // The server decides scope; this catches a vault (or something
    // impersonating one) answering for an environment the token is not for.
    if (body.environment !== environment) {
      throw new VaultError(
        `This is a ${environment} token but the vault answered for ${body.environment}. Refusing to load.`,
        { code: 'SCOPE_MISMATCH' },
      );
    }

    // No prototype, so a variable named like an Object.prototype member
    // (`__proto__` above all) is stored as a plain key rather than silently
    // dropped or treated as a prototype assignment.
    const values = Object.create(null);
    const shared = [];
    for (const set of body.shared ?? []) {
      if (!hasKeyShape(set)) {
        throw new VaultError('The vault sent a shared set this loader cannot read.', { code: 'BAD_RESPONSE' });
      }
      const names = openBlock(wrapKey, set, set.project.id, environment, tokenHash, set.project.name, values);
      shared.push({ project: set.project.name, names });
    }
    openBlock(wrapKey, body, body.project.id, environment, tokenHash, null, values);
    return { project: body.project.name, environment, values, shared };
  } finally {
    wrapKey.fill(0);
  }
}

/**
 * A fingerprint of this token's variables — names, versions and key
 * generation, no values. It changes whenever any variable does, which is all
 * `vault-run --watch` needs to know to restart a service.
 */
async function checkVersion(options = {}) {
  const rawUrl = options.url ?? process.env.VAULT_URL;
  const rawToken = options.token ?? process.env.VAULT_TOKEN;
  if (!rawUrl) throw new VaultError('VAULT_URL is not set.', { code: 'NOT_CONFIGURED' });
  if (!rawToken) throw new VaultError('VAULT_TOKEN is not set.', { code: 'NOT_CONFIGURED' });

  const base = baseUrl(rawUrl);
  const { secret } = parseToken(rawToken);
  const { authKey, wrapKey } = deriveKeys(secret);
  secret.fill(0);
  wrapKey.fill(0);
  try {
    const body = await request(`${base}/v1/secrets/version`, authKey.toString('base64url'), options);
    if (!body || typeof body.fingerprint !== 'string') {
      throw new VaultError('The vault response is missing fields.', { code: 'BAD_RESPONSE' });
    }
    return body.fingerprint;
  } finally {
    authKey.fill(0);
  }
}

/**
 * Fetch, decrypt, and copy into process.env.
 *
 * A variable already set in the environment wins unless `override` is true,
 * so a value exported in a shell for one run still takes precedence — the
 * same rule dotenv follows.
 *
 * Returns the names loaded and the names kept, never the values.
 */
async function loadSecrets(options = {}) {
  const { project, environment, values, shared } = await fetchSecrets(options);
  const target = options.target ?? process.env;
  const loaded = [];
  const kept = [];
  for (const [name, value] of Object.entries(values)) {
    if (!options.override && target[name] !== undefined) {
      kept.push(name);
      continue;
    }
    target[name] = value;
    loaded.push(name);
  }
  return { project, environment, loaded, kept, shared };
}

module.exports = { loadSecrets, fetchSecrets, checkVersion, VaultError };
