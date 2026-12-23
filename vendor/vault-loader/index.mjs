// ES module entry. The implementation is CommonJS so one file serves both.
import loader from './index.cjs';

export const { loadSecrets, fetchSecrets, checkVersion, VaultError } = loader;
export default loader;
