import { type ChatReferenceIdentity } from 'enjaz-force-shared/ai';

export const isObjectChatReference = (
  reference: ChatReferenceIdentity,
): reference is Extract<
  ChatReferenceIdentity,
  { objectNameSingular: string }
> => 'objectNameSingular' in reference;
