import { type ExtendedUIMessage } from 'enjaz-force-shared/ai';
import { type Nullable } from 'enjaz-force-shared/types';
import { isDefined } from 'enjaz-force-shared/utils';

import { currentWorkspaceMemberState } from '@/auth/states/currentWorkspaceMemberState';
import { isAiChatMessageOwn } from '@/ai-chat/messages/utils/isAiChatMessageOwn';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';

export const useIsOwnAiChatMessage = (
  message: Nullable<Pick<ExtendedUIMessage, 'role' | 'metadata'>>,
) => {
  const currentWorkspaceMember = useAtomStateValue(currentWorkspaceMemberState);

  return (
    isDefined(message) &&
    isAiChatMessageOwn({
      message,
      currentWorkspaceMemberId: currentWorkspaceMember?.id,
      isSenderlessUserMessageOwn: false,
    })
  );
};
