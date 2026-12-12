import { type AiDataPolicy } from 'enjaz-force-shared/ai';

import { createAtomState } from '@/ui/utilities/state/jotai/utils/createAtomState';

export const pendingAiDataPolicyState = createAtomState<AiDataPolicy | null>({
  key: 'pendingAiDataPolicyState',
  defaultValue: null,
});
