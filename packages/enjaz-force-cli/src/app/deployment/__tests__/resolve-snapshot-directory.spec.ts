import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { resolveSnapshotDirectory } from '@/app/deployment/resolve-snapshot-directory';
import { type ToolingBuild } from '@/app/types/tooling-result.type';

const appPath = '/app';
const build: ToolingBuild = {
  buildId: 'build-id',
  contentHash: 'hash',
  application: {
    universalIdentifier: 'app-id',
    name: 'app',
    displayName: 'App',
  },
  manifestFormat: 'enjaz-force-application',
  manifest: {},
  files: [],
};

describe('resolveSnapshotDirectory', () => {
  it.each(['.enjazForce/cli/snapshots/build-cli/files'])(
    'accepts the snapshot inside %s',
    (path) => {
      const directory = join(appPath, path);
      expect(
        resolveSnapshotDirectory({
          build: { ...build, directory },
          appPath,
        }),
      ).toBe(directory);
    },
  );
  it.each([
    '.enjazForce/snapshots/build-sdk/files',
    '.enjazForce/cli/pull-base.json',
    '.enjazForce/output',
    '.enjazForce/cli/snapshots',
    '.enjazForce/snapshots',
    '.enjazForce/cli/snapshots-other/files',
    '.enjazForce/cli/snapshots/../../../outside',
    '../other/.enjazForce/cli/snapshots/build/files',
  ])('rejects %s outside the CLI snapshot directory', (path) => {
    expect(() =>
      resolveSnapshotDirectory({
        build: { ...build, directory: join(appPath, path) },
        appPath,
      }),
    ).toThrow(expect.objectContaining({ code: 'SNAPSHOT_INVALID' }));
  });
});
