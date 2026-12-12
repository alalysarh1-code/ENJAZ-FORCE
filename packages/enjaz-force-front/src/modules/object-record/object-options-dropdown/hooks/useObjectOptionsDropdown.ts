import { useDropdownContextStateManagement } from '@/dropdown-context-state-management/hooks/useDropdownContextStateManagement';
import { ObjectOptionsDropdownContext } from '@/object-record/object-options-dropdown/states/contexts/ObjectOptionsDropdownContext';
import { useContext } from 'react';
import { isDefined } from 'enjaz-force-shared/utils';
import { doNotTranslate } from 'enjaz-force-shared/i18n';

export const useObjectOptionsDropdown = () => {
  const context = useContext(ObjectOptionsDropdownContext);

  if (!isDefined(context)) {
    throw new Error(
      doNotTranslate('useObjectOptionsDropdown must be used within a context'),
    );
  }

  const { closeDropdown } = useDropdownContextStateManagement({
    context: ObjectOptionsDropdownContext,
  });

  return {
    ...context,
    closeDropdown,
  };
};
