import { MetadataApiClient } from 'enjaz-force-client-sdk/metadata';
import { type InboxThreadRecordInput } from 'enjaz-force-shared/application';

export const attachRecordToInboxThread = async (
  input: InboxThreadRecordInput,
): Promise<void> => {
  const client = new MetadataApiClient();

  await client.mutation({
    attachRecordToInboxThread: { __args: { input } },
  });
};
