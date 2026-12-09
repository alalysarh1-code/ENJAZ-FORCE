import { z } from 'zod';

import { runEnjazForce } from './run-enjaz-force';

const buildResultSchema = z.object({
  manifest: z.object({
    logicFunctions: z.array(z.object({ name: z.string() })),
  }),
});

export const readManifestLogicFunctionNamesOrThrow = async (): Promise<
  string[]
> => {
  const result = await runEnjazForce(['app', 'build']);

  if (!result.ok) {
    throw new Error(`App build failed: ${JSON.stringify(result.error)}`);
  }

  const { manifest } = buildResultSchema.parse(result.data);

  return manifest.logicFunctions.map((logicFunction) => logicFunction.name);
};
