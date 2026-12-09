import { type AgentMessageReactionSummary } from 'enjaz-force-shared/ai';

import { createAtomFamilyState } from '@/ui/utilities/state/jotai/utils/createAtomFamilyState';

export const aiChatMessageReactionsFamilyState = createAtomFamilyState<
  AgentMessageReactionSummary[],
  { messageId: string }
>({
  key: 'aiChatMessageReactionsFamilyState',
  defaultValue: [],
});
