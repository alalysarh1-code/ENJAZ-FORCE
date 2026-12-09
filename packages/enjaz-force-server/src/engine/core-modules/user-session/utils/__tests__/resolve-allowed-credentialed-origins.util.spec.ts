import { ConfigVariables } from 'src/engine/core-modules/enjaz-force-config/config-variables';
import { NodeEnvironment } from 'src/engine/core-modules/enjaz-force-config/interfaces/node-environment.interface';
import { type EnjazForceConfigService } from 'src/engine/core-modules/enjaz-force-config/enjaz-force-config.service';
import { resolveAllowedCredentialedOrigins } from 'src/engine/core-modules/user-session/utils/resolve-allowed-credentialed-origins.util';

type AllowedOriginsConfigVariables = Pick<
  ConfigVariables,
  'SERVER_URL' | 'FRONTEND_URL' | 'AUTH_COOKIE_ALLOWED_ORIGINS' | 'NODE_ENV'
>;

const PRODUCTION_CONFIG_VARIABLES: AllowedOriginsConfigVariables = {
  SERVER_URL: 'https://api.enjaz-force.com',
  FRONTEND_URL: 'https://app.enjaz-force.com',
  AUTH_COOKIE_ALLOWED_ORIGINS: '',
  NODE_ENV: NodeEnvironment.PRODUCTION,
};

const buildEnjazForceConfigService = (
  allowedOriginsConfigVariables: AllowedOriginsConfigVariables,
): Pick<EnjazForceConfigService, 'get'> => {
  const configVariables = Object.assign(
    new ConfigVariables(),
    allowedOriginsConfigVariables,
  );

  return {
    get: (key) => configVariables[key],
  };
};

describe('resolveAllowedCredentialedOrigins', () => {
  it('should allow the server, frontend and explicit origins', () => {
    const allowedOrigins = resolveAllowedCredentialedOrigins(
      buildEnjazForceConfigService({
        ...PRODUCTION_CONFIG_VARIABLES,
        SERVER_URL: 'https://api.enjaz-force.com/graphql',
        FRONTEND_URL: 'https://App.enjaz-force.com',
        AUTH_COOKIE_ALLOWED_ORIGINS: ' https://other.example , file:///tmp',
      }),
    );

    expect([...allowedOrigins]).toEqual([
      'https://api.enjaz-force.com',
      'https://app.enjaz-force.com',
      'https://other.example',
    ]);
  });

  it('should skip derived loopback origins in production only', () => {
    const loopbackConfigVariables: AllowedOriginsConfigVariables = {
      SERVER_URL: 'http://localhost:3000',
      FRONTEND_URL: 'http://localhost:3001',
      AUTH_COOKIE_ALLOWED_ORIGINS: 'http://localhost:3001',
      NODE_ENV: NodeEnvironment.PRODUCTION,
    };

    const productionAllowedOrigins = resolveAllowedCredentialedOrigins(
      buildEnjazForceConfigService(loopbackConfigVariables),
    );
    const developmentAllowedOrigins = resolveAllowedCredentialedOrigins(
      buildEnjazForceConfigService({
        ...loopbackConfigVariables,
        NODE_ENV: NodeEnvironment.DEVELOPMENT,
      }),
    );

    expect([...productionAllowedOrigins]).toEqual(['http://localhost:3001']);
    expect([...developmentAllowedOrigins]).toEqual([
      'http://localhost:3000',
      'http://localhost:3001',
    ]);
  });

  it('should reuse the resolved origins while the config is unchanged', () => {
    const enjazForceConfigService = buildEnjazForceConfigService(
      PRODUCTION_CONFIG_VARIABLES,
    );

    expect(resolveAllowedCredentialedOrigins(enjazForceConfigService)).toBe(
      resolveAllowedCredentialedOrigins(enjazForceConfigService),
    );
  });

  it('should resolve the origins again when the config changes', () => {
    const allowedOriginsBeforeChange = resolveAllowedCredentialedOrigins(
      buildEnjazForceConfigService(PRODUCTION_CONFIG_VARIABLES),
    );
    const allowedOriginsAfterChange = resolveAllowedCredentialedOrigins(
      buildEnjazForceConfigService({
        ...PRODUCTION_CONFIG_VARIABLES,
        AUTH_COOKIE_ALLOWED_ORIGINS: 'https://other.example',
      }),
    );

    expect(allowedOriginsAfterChange).not.toBe(allowedOriginsBeforeChange);
    expect(allowedOriginsBeforeChange.has('https://other.example')).toBe(false);
    expect(allowedOriginsAfterChange.has('https://other.example')).toBe(true);
  });
});
