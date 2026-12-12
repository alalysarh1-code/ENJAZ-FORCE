import { type RunAgentInput } from 'enjaz-force-sdk/logic-function';

type TelegramAssistantAgentMessage = Exclude<
  NonNullable<RunAgentInput['input']>,
  string
>[number];

export type TelegramAssistantAttachment = NonNullable<
  TelegramAssistantAgentMessage['attachments']
>[number];
