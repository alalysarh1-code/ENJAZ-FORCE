import { type ExtendedUIMessagePart } from 'enjaz-force-shared/ai';

export const isHiddenReasoningPart = (part: ExtendedUIMessagePart): boolean =>
  part.type === 'reasoning' &&
  part.state !== 'streaming' &&
  part.text.trim().length === 0;
