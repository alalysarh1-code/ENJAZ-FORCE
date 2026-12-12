import { type ExtendedUIMessage } from 'enjaz-force-shared/ai';

export const hasNoAssistantMessage = (
  messages: Pick<ExtendedUIMessage, 'role'>[],
): boolean => messages.every((message) => message.role !== 'assistant');
