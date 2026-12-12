import { NavigationMenuItemType } from 'enjaz-force-shared/types';
import { isDefined } from 'enjaz-force-shared/utils';

import { type NavigationMenuItem } from '~/generated-metadata/graphql';

export const isNavigationMenuItemBuiltInSection = (
  item: Pick<NavigationMenuItem, 'type' | 'builtInSectionKey'>,
) =>
  item.type === NavigationMenuItemType.SECTION &&
  isDefined(item.builtInSectionKey);
