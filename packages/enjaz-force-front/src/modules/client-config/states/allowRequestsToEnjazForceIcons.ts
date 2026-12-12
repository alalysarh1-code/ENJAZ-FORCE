import { createAtomState } from '@/ui/utilities/state/jotai/utils/createAtomState';

export const allowRequestsToEnjazForceIconsState = createAtomState<boolean>({
  key: 'allowRequestsToEnjazForceIcons',
  defaultValue: true,
});
