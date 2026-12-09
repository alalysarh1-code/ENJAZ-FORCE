import { type ExtendedUIMessage } from 'enjaz-force-shared/ai';

import { isSilentAiChatMessage } from '@/ai-chat/messages/utils/isSilentAiChatMessage';
import { isStructuredRequestAnswerAiChatMessage } from '@/ai-chat/messages/utils/isStructuredRequestAnswerAiChatMessage';

export const isHiddenAiChatMessage = (message: ExtendedUIMessage): boolean =>
  isSilentAiChatMessage(message) ||
  isStructuredRequestAnswerAiChatMessage(message);
