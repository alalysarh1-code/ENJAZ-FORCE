import { type FrontComponentToolCall } from 'enjaz-force-sdk/front-component';

// The call's id and name come from the host context, which can arrive after the first tool event
export type FrontComponentMcpAppToolCallProgress = Omit<
  FrontComponentToolCall,
  'toolCallId' | 'toolName'
>;
