import { doNotTranslate } from 'enjaz-force-shared/i18n';

// A bare `npx enjaz-force` would run the deprecated binary from the app's enjaz-force-sdk
export const ENJAZ_FORCE_CLI_CREATE_APP_COMMANDS = doNotTranslate([
  'npx enjaz-force@latest app init my-app',
  'cd my-app',
  'yarn install',
  'npx enjaz-force@latest app apply --create',
  'npx enjaz-force@latest app dev',
]);
