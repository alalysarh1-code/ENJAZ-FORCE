import { build } from 'esbuild';
import { resolve } from 'node:path';

const RENDERER_DIRECTORY = resolve(__dirname, '../..');

const ENJAZ_FORCE_SHARED_ENTRY_POINTS = ['application', 'types', 'utils'];

const buildScript = async (entryPoint: string): Promise<string> => {
  const result = await build({
    entryPoints: [resolve(RENDERER_DIRECTORY, entryPoint)],
    bundle: true,
    platform: 'browser',
    format: 'iife',
    minify: true,
    legalComments: 'none',
    write: false,
    define: { 'process.env.NODE_ENV': JSON.stringify('production') },
    alias: {
      'enjaz-force-sdk/front-component-renderer': resolve(
        RENDERER_DIRECTORY,
        '../enjaz-force-sdk/src/front-component-renderer/index.ts',
      ),
      ...Object.fromEntries(
        ENJAZ_FORCE_SHARED_ENTRY_POINTS.map((enjazForceSharedEntryPoint) => [
          `enjaz-force-shared/${enjazForceSharedEntryPoint}`,
          resolve(
            RENDERER_DIRECTORY,
            `../enjaz-force-shared/src/${enjazForceSharedEntryPoint}/index.ts`,
          ),
        ]),
      ),
    },
  });

  return result.outputFiles[0].text;
};

const buildStylesheet = async (entryPoint: string): Promise<string> => {
  const result = await build({
    entryPoints: [resolve(RENDERER_DIRECTORY, entryPoint)],
    bundle: true,
    minify: true,
    legalComments: 'none',
    loader: { '.woff2': 'dataurl', '.webp': 'dataurl' },
    write: false,
  });

  return result.outputFiles[0].text;
};

// Both the ENJAZ FORCE iframe and the MCP App render on a real DOM, so they share this bundling
export const buildFrontComponentDocumentAssets = async ({
  scriptEntryPoint,
  stylesheetEntryPoint,
}: {
  scriptEntryPoint: string;
  stylesheetEntryPoint: string;
}): Promise<{ script: string; stylesheet: string }> => {
  const [script, stylesheet] = await Promise.all([
    buildScript(scriptEntryPoint),
    buildStylesheet(stylesheetEntryPoint),
  ]);

  return { script, stylesheet };
};
