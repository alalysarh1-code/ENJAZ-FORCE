import { createAtomFamilyState } from '@/ui/utilities/state/jotai/utils/createAtomFamilyState';
import { type SelectOption } from 'enjaz-force-ui/primitives/input';

export const workflowCodeFieldsDynamicEnumOptionsFamilyState =
  createAtomFamilyState<SelectOption[], string>({
    key: 'workflowCodeFieldsDynamicEnumOptionsFamilyState',
    defaultValue: [],
  });
