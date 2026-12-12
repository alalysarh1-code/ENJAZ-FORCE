import { type ToolCallApprovalResponse } from 'enjaz-force-shared/ai';

import { createAtomFamilyState } from '@/ui/utilities/state/jotai/utils/createAtomFamilyState';

export const aiChatToolCallApprovalPendingResponseFamilyState =
  createAtomFamilyState<
    ToolCallApprovalResponse | null,
    { toolCallId: string }
  >({
    key: 'aiChatToolCallApprovalPendingResponseFamilyState',
    defaultValue: null,
  });
