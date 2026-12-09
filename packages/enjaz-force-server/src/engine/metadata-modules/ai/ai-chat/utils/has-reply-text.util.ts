import { isNonEmptyString } from '@sniptt/guards';
import { type ExtendedUIMessagePart } from 'enjaz-force-shared/ai';

export const hasReplyText = (parts: ExtendedUIMessagePart[]): boolean =>
  parts.some((part) => part.type === 'text' && isNonEmptyString(part.text));
