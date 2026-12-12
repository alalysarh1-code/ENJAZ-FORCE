import { MetadataApiClient } from 'enjaz-force-client-sdk/metadata';
import {
  type EnqueueJobInput,
  type EnqueueJobResult,
} from 'enjaz-force-shared/application';

/**
 * @deprecated Use `enqueueJobs` instead.
 */
export const enqueueJob = async (
  input: EnqueueJobInput,
): Promise<EnqueueJobResult> => {
  const client = new MetadataApiClient();

  const { enqueueJob: result } = await client.mutation({
    enqueueJob: {
      __args: { input },
      enqueued: true,
      logicFunctionUniversalIdentifier: true,
      jobId: true,
    },
  });

  return result;
};
