import { type RunAgentInput } from 'enjaz-force-sdk/logic-function';

export type SlackAssistantAgentMessage = NonNullable<
  RunAgentInput['messages']
>[number];
