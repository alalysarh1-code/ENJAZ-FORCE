import { type EnjazForceConfigService } from 'src/engine/core-modules/enjaz-force-config/enjaz-force-config.service';
import { deriveWebPushVapidKeyPair } from 'src/engine/core-modules/web-push/utils/derive-web-push-vapid-key-pair.util';

const buildConfig = (
  env: Record<string, string>,
): Pick<EnjazForceConfigService, 'get'> => ({
  get: jest.fn((key: string) => env[key]) as never,
});

const TEST_KEY_PAIR = {
  publicKey:
    'BHE47JVM7E5xMeSroXbbcZUthPKAC32A4dGcMaHMuiTEjPQAbEEhAgGZaJBtwck616y1Phrk9DtZjQA9dL3DQ0s',
  privateKey: 'EmouUgDGfY4mdD_lA1uvzr0MG57_Oud8eHZeg6ChFcs',
};

describe('deriveWebPushVapidKeyPair', () => {
  it('should derive a stable key pair from ENCRYPTION_KEY and SERVER_URL', () => {
    expect(
      deriveWebPushVapidKeyPair({
        enjazForceConfigService: buildConfig({
          ENCRYPTION_KEY: 'test-encryption-key',
          APP_SECRET: 'app-secret',
          SERVER_URL: 'https://api.enjaz-force.com/',
        }),
      }),
    ).toEqual(TEST_KEY_PAIR);
  });

  it('should fall back to APP_SECRET on legacy instances', () => {
    expect(
      deriveWebPushVapidKeyPair({
        enjazForceConfigService: buildConfig({
          APP_SECRET: 'test-encryption-key',
          SERVER_URL: 'https://api.enjaz-force.com',
        }),
      }),
    ).toEqual(TEST_KEY_PAIR);
  });

  it('should derive another key pair for another SERVER_URL sharing the same key', () => {
    expect(
      deriveWebPushVapidKeyPair({
        enjazForceConfigService: buildConfig({
          ENCRYPTION_KEY: 'test-encryption-key',
          SERVER_URL: 'https://staging.enjaz-force.com',
        }),
      }).publicKey,
    ).not.toEqual(TEST_KEY_PAIR.publicKey);
  });
});
