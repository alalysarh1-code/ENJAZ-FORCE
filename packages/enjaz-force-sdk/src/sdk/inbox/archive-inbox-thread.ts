import { MetadataApiClient } from 'enjaz-force-client-sdk/metadata';
import { type ArchiveInboxThreadInput } from 'enjaz-force-shared/application';

export const archiveInboxThread = async (
  input: ArchiveInboxThreadInput,
): Promise<void> => {
  const client = new MetadataApiClient();

  await client.mutation({
    archiveInboxThread: { __args: { input } },
  });
};
