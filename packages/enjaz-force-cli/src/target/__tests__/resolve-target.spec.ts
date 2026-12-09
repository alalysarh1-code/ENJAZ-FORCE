import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { isDefined } from 'enjaz-force-shared/utils';
import { beforeEach, describe, expect, it } from 'vitest';

import { type CliWarning } from '@/output/types/cli-warning.type';
import { resolveTarget } from '@/target/resolve-target';

const CONFIG = {
  version: 1,
  defaultRemote: 'prod',
  remotes: {
    prod: { apiUrl: 'https://acme.enjaz-force.com/', apiKey: 'prod-key' },
    staging: {
      apiUrl: 'https://staging.enjaz-force.com',
      apiKey: 'staging-key',
      enjazForceCLIAccessToken: 'staging-access-token',
    },
    signedOut: { apiUrl: 'https://old.enjaz-force.com' },
  },
};

describe('resolveTarget', () => {
  let configPath: string;
  let warnings: CliWarning[];

  const resolve = (
    environment: NodeJS.ProcessEnv,
    remoteFlag?: string,
    path = configPath,
  ) =>
    resolveTarget({
      environment,
      remoteFlag,
      configPath: path,
      signal: new AbortController().signal,
      warn: (warning) => warnings.push(warning),
    });

  beforeEach(async () => {
    const directory = await mkdtemp(join(tmpdir(), 'enjaz-force-cli-target-'));

    configPath = join(directory, 'config.json');
    warnings = [];
    await writeFile(configPath, JSON.stringify(CONFIG));
  });

  it('uses the environment pair without reading the config', async () => {
    await writeFile(configPath, '{ broken');

    await expect(
      resolve({
        ENJAZ_FORCE_API_URL: 'https://Acme.enjaz-force.com/crm/',
        ENJAZ_FORCE_API_KEY: 'secret',
      }),
    ).resolves.toEqual({
      apiUrl: 'https://acme.enjaz-force.com/crm',
      bearerToken: 'secret',
      credentialKind: 'apiKey',
      source: 'environment',
    });
  });

  it('falls back to the saved default remote', async () => {
    await expect(resolve({})).resolves.toEqual({
      apiUrl: 'https://acme.enjaz-force.com',
      bearerToken: 'prod-key',
      credentialKind: 'apiKey',
      source: 'remote',
      remoteName: 'prod',
    });
  });

  it('selects a remote with ENJAZ_FORCE_REMOTE', async () => {
    await expect(resolve({ ENJAZ_FORCE_REMOTE: 'staging' })).resolves.toMatchObject({
      remoteName: 'staging',
    });
  });

  it('prefers a saved OAuth access token over an API key, like enjaz-force-sdk', async () => {
    await expect(resolve({}, 'staging')).resolves.toMatchObject({
      bearerToken: 'staging-access-token',
      credentialKind: 'oauth',
    });
  });

  it('lets --remote win over the environment and says so', async () => {
    await expect(
      resolve(
        { ENJAZ_FORCE_API_URL: 'https://other.example.com', ENJAZ_FORCE_API_KEY: 'k' },
        'staging',
      ),
    ).resolves.toMatchObject({ remoteName: 'staging' });
    expect(warnings).toEqual([
      {
        code: 'ENVIRONMENT_TARGET_IGNORED',
        message:
          'Using remote staging. Ignoring ENJAZ_FORCE_API_URL and ENJAZ_FORCE_API_KEY.',
      },
    ]);
  });

  it.each([
    [{}, undefined, 'TARGET_REQUIRED', 2, 'missing.json'],
    [
      { ENJAZ_FORCE_API_URL: ' ', ENJAZ_FORCE_API_KEY: '' },
      undefined,
      'TARGET_REQUIRED',
      2,
      'missing.json',
    ],
    [
      { ENJAZ_FORCE_API_URL: 'https://acme.enjaz-force.com' },
      undefined,
      'INCOMPLETE_TARGET',
      2,
      undefined,
    ],
    [
      { ENJAZ_FORCE_REMOTE: 'prod', ENJAZ_FORCE_API_KEY: 'k' },
      undefined,
      'CONFLICTING_TARGET',
      2,
      undefined,
    ],
    [{}, 'nope', 'UNKNOWN_REMOTE', 2, undefined],
    [{}, 'signedOut', 'AUTH_REQUIRED', 3, undefined],
    [
      { ENJAZ_FORCE_API_URL: 'acme.enjaz-force.com', ENJAZ_FORCE_API_KEY: 'k' },
      undefined,
      'INVALID_API_URL',
      2,
      undefined,
    ],
    [
      {
        ENJAZ_FORCE_API_URL: 'https://user:pw@acme.enjaz-force.com',
        ENJAZ_FORCE_API_KEY: 'k',
      },
      undefined,
      'INVALID_API_URL',
      2,
      undefined,
    ],
    [
      { ENJAZ_FORCE_API_URL: 'https://acme.enjaz-force.com?x=1', ENJAZ_FORCE_API_KEY: 'k' },
      undefined,
      'INVALID_API_URL',
      2,
      undefined,
    ],
  ] as const)(
    'fails for %j with --remote %s as %s',
    async (environment, remoteFlag, code, exitCode, configFileName) => {
      const path = isDefined(configFileName)
        ? join(configPath, '..', configFileName)
        : configPath;

      await expect(
        resolve(environment, remoteFlag, path),
      ).rejects.toMatchObject({ code, exitCode });
    },
  );
});
