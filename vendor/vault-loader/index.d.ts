export interface LoaderOptions {
  /** Defaults to process.env.VAULT_URL. Must be https:// except on localhost. */
  url?: string;
  /** Defaults to process.env.VAULT_TOKEN. */
  token?: string;
  /** Replace variables that are already set. Default false. */
  override?: boolean;
  /** Where loadSecrets writes. Default process.env. */
  target?: Record<string, string | undefined>;
  /** Per attempt. Default 10 000 ms. */
  timeoutMs?: number;
  /** Extra attempts after a network error, 5xx or 429. Default 2. */
  retries?: number;
  /** For tests. Default globalThis.fetch. */
  fetch?: typeof fetch;
}

/** A shared set the project reads, and the variable names it supplied. */
export interface SharedSource {
  project: string;
  names: string[];
}

export interface LoadResult {
  project: string;
  environment: 'dev' | 'staging' | 'prod';
  /** Names written to the target. */
  loaded: string[];
  /** Names left alone because they were already set. */
  kept: string[];
  /** Shared sets applied before the project's own values, in link order. */
  shared: SharedSource[];
}

export interface FetchResult {
  project: string;
  environment: 'dev' | 'staging' | 'prod';
  /** Every value: shared sets first, the project's own last and winning. */
  values: Record<string, string>;
  shared: SharedSource[];
}

export declare class VaultError extends Error {
  readonly status: number | undefined;
  readonly code: string | undefined;
}

export declare function loadSecrets(options?: LoaderOptions): Promise<LoadResult>;
export declare function fetchSecrets(options?: LoaderOptions): Promise<FetchResult>;
/** A fingerprint that changes whenever any of this token's variables does. No values. */
export declare function checkVersion(options?: LoaderOptions): Promise<string>;

declare const loader: {
  loadSecrets: typeof loadSecrets;
  fetchSecrets: typeof fetchSecrets;
  checkVersion: typeof checkVersion;
  VaultError: typeof VaultError;
};
export default loader;
