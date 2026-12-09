import { isToolUIPart } from 'ai';
import { type ExtendedUIMessagePart } from 'enjaz-force-shared/ai';

import { type ThinkingStepPart } from '@/ai-chat/thinking-steps/types/ThinkingStepPart';

export const isThinkingStepPart = (
  part: ExtendedUIMessagePart,
): part is ThinkingStepPart => {
  if (part.type === 'reasoning') {
    return true;
  }

  return isToolUIPart(part);
};
