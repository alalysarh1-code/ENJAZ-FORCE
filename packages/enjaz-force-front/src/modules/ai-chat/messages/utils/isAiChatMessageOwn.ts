import { type ExtendedUIMessage } from 'enjaz-force-shared/ai';
import { isDefined } from 'enjaz-force-shared/utils';

import { AGENT_MESSAGE_ROLE } from '@/ai-chat/messages/constants/AgentMessageRole';

export const isAiChatMessageOwn = ({
  message,
  currentWorkspaceMemberId,
  isSenderlessUserMessageOwn,
}: {
  message: Pick<ExtendedUIMessage, 'role' | 'metadata'>;
  currentWorkspaceMemberId: string | undefined;
  isSenderlessUserMessageOwn: boolean;
}) => {
  if (isDefined(message.metadata?.senderApplicationId)) {
    return false;
  }

  const senderWorkspaceMemberId = message.metadata?.senderWorkspaceMemberId;

  if (isDefined(senderWorkspaceMemberId)) {
    return senderWorkspaceMemberId === currentWorkspaceMemberId;
  }

  return message.role === AGENT_MESSAGE_ROLE.USER && isSenderlessUserMessageOwn;
};
