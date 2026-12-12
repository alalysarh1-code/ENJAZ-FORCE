import { type ProposedToolCall } from 'enjaz-force-shared/ai';

export type AiChatPendingRecordApproval = {
  toolCallId: string;
  proposal: Extract<
    ProposedToolCall,
    { template: 'recordCreate' | 'recordUpdate' | 'recordDelete' }
  >;
};
