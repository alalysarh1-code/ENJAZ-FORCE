import { type EmailAttachment } from 'enjaz-force-shared/types';
import { type EmailRecipients } from 'enjaz-force-shared/workflow';

export type WorkflowSendEmailActionInput = {
  connectedAccountId: string;
  fromHandle?: string;
  recipients: EmailRecipients;
  subject?: string;
  body?: string;
  files?: EmailAttachment[];
  inReplyTo?: string;
};
