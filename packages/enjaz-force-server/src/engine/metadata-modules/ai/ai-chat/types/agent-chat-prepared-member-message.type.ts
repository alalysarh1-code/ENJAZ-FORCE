import { type ExtendedUIMessagePart } from 'enjaz-force-shared/ai';

export type AgentChatPreparedMemberMessage = {
  id?: string;
  text: string;
  parts: ExtendedUIMessagePart[];
};
