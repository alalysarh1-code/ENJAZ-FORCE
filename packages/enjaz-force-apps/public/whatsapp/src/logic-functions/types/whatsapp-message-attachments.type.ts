import { type IngestMessageAttachment } from 'enjaz-force-sdk/logic-function';

export type WhatsappMessageAttachments = {
  messageExternalId: string;
  attachments: IngestMessageAttachment[];
};
