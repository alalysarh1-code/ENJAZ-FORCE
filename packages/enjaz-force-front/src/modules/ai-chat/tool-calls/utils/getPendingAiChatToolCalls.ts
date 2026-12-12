import { type ExtendedUIMessage } from 'enjaz-force-shared/ai';
import { isDefined } from 'enjaz-force-shared/utils';

import { type AiChatPendingToolCall } from '@/ai-chat/tool-calls/types/AiChatPendingToolCall';
import { parsePendingToolCall } from '@/ai-chat/tool-calls/utils/parsePendingToolCall';

export const getPendingAiChatToolCalls = (
  messages: ExtendedUIMessage[],
): AiChatPendingToolCall[] =>
  messages
    .flatMap((message) => message.parts.map(parsePendingToolCall))
    .filter(isDefined);
