import { type IngestMessageAttachment } from 'enjaz-force-sdk/logic-function';

export type LinkedinMessageAttachments = {
  messageExternalId: string;
  attachments: IngestMessageAttachment[];
};
