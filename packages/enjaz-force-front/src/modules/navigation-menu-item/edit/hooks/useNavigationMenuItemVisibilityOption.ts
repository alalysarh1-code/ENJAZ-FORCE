import { useLingui } from '@lingui/react/macro';
import { isDefined } from 'enjaz-force-shared/utils';
import { IconEye, IconEyeX } from 'enjaz-force-ui/icon';

import { type NavigationMenuItemOption } from '@/navigation-menu-item/edit/types/NavigationMenuItemOption';
import { useNavigationMenuItemVisibilitySidePanel } from '@/side-panel/hooks/useNavigationMenuItemVisibilitySidePanel';
import { useIsFeatureEnabled } from '@/workspace/hooks/useIsFeatureEnabled';
import {
  FeatureFlagKey,
  type NavigationMenuItem,
} from '~/generated-metadata/graphql';

export const useNavigationMenuItemVisibilityOption = (
  item: Pick<NavigationMenuItem, 'id' | 'conditionalAvailability'> | undefined,
): NavigationMenuItemOption | null => {
  const { t } = useLingui();
  const { openNavigationMenuItemVisibilityInSidePanel } =
    useNavigationMenuItemVisibilitySidePanel();
  const isVisibilityRuleEnabled = useIsFeatureEnabled(
    FeatureFlagKey.IS_WIDGET_CONDITIONAL_AVAILABILITY_ENABLED,
  );

  if (!isVisibilityRuleEnabled || !isDefined(item)) {
    return null;
  }

  const hasVisibilityRule = isDefined(item.conditionalAvailability);

  return {
    id: 'visibility',
    label: t`Visibility`,
    Icon: hasVisibilityRule ? IconEyeX : IconEye,
    contextualText: hasVisibilityRule ? t`Custom rule` : t`Everyone`,
    contextualTextPlacement: 'end',
    onClick: () => openNavigationMenuItemVisibilityInSidePanel(item.id),
  };
};
