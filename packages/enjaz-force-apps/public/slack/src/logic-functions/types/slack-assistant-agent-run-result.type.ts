import { type RunAgentResult } from 'enjaz-force-sdk/logic-function';

export type SlackAssistantAgentRunResult =
  | RunAgentResult
  | { threadId: null; result: null; error: string; success: false };
