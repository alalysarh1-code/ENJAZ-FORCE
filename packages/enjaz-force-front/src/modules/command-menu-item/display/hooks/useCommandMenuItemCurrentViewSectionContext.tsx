import { isDefined } from 'enjaz-force-shared/utils';
import { useIcons } from 'enjaz-force-ui/icon/provider';
import { useTheme } from 'enjaz-force-ui/theme';

import { type CommandMenuItemSectionContext } from '@/command-menu-item/types/CommandMenuItemSectionContext';
import { contextStoreCurrentViewIdComponentState } from '@/context-store/states/contextStoreCurrentViewIdComponentState';
import { useAtomComponentStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomComponentStateValue';
import { useAtomFamilySelectorValue } from '@/ui/utilities/state/jotai/hooks/useAtomFamilySelectorValue';
import { viewFromViewIdFamilySelector } from '@/views/states/selectors/viewFromViewIdFamilySelector';

export const useCommandMenuItemCurrentViewSectionContext = ():
  | CommandMenuItemSectionContext
  | undefined => {
  const theme = useTheme();
  const { getIcon } = useIcons();

  const contextStoreCurrentViewId = useAtomComponentStateValue(
    contextStoreCurrentViewIdComponentState,
  );

  const view = useAtomFamilySelectorValue(viewFromViewIdFamilySelector, {
    viewId: contextStoreCurrentViewId ?? '',
  });

  if (!isDefined(view)) {
    return undefined;
  }

  const ViewIcon = getIcon(view.icon);

  return {
    icon: <ViewIcon size={theme.icon.size.md} />,
    label: view.name,
  };
};
