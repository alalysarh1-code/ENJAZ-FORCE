import { type MetadataApiClient } from 'enjaz-force-client-sdk/metadata';
import { z } from 'zod';

import { fetchFrontComponentPreviewMetadataQueryOrThrow } from '@/ai-chat/tool-calls/utils/fetchFrontComponentPreviewMetadataQueryOrThrow';

export const createQueryFrontComponentPreviewMetadata =
  (
    getApplicationAccessToken: () => Promise<string>,
  ): MetadataApiClient['query'] =>
  async (selection) => {
    const { MetadataApiClient } = await import('enjaz-force-client-sdk/metadata');
    const client = new MetadataApiClient({
      fetch: (_url: string, request: RequestInit) =>
        fetchFrontComponentPreviewMetadataQueryOrThrow({
          body: z.string().parse(request.body),
          getApplicationAccessToken,
        }),
    });

    return client.query(selection);
  };
