import { type CommandMenuCoreObjectName } from 'enjaz-force-shared/types';
import { isDefined } from 'enjaz-force-shared/utils';
import { type CommandMenuItemFieldsFragment } from '~/generated-metadata/graphql';

export const doesCommandMenuItemMatchCoreObjectName =
  (coreObjectName: CommandMenuCoreObjectName | null) =>
  (item: Pick<CommandMenuItemFieldsFragment, 'availabilityCoreObjectName'>) =>
    !isDefined(item.availabilityCoreObjectName) ||
    item.availabilityCoreObjectName === coreObjectName;
