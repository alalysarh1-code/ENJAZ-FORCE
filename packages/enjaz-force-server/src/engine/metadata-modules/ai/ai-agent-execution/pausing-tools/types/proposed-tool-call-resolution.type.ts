import { type ProposedToolCall } from 'enjaz-force-shared/ai';

export type ProposedToolCallResolution =
  | { proposal: ProposedToolCall }
  | { error: string };
