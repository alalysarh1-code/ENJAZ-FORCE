import { isDefined, isNonEmptyArray } from 'enjaz-force-shared/utils';

import { type AiChatNewThreadRecipients } from '@/ai-chat/composer/types/AiChatNewThreadRecipients';

export const hasAiChatNewThreadRecipients = ({
  channelId,
  isAssistantParticipant,
  recipientWorkspaceMemberIds,
}: AiChatNewThreadRecipients) =>
  isAssistantParticipant ||
  isNonEmptyArray(recipientWorkspaceMemberIds) ||
  isDefined(channelId);
