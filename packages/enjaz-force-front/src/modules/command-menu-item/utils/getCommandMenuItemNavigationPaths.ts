import { isDefined } from 'enjaz-force-shared/utils';

import { isPathCommandMenuItemPayload } from '@/command-menu-item/engine-command/utils/isPathCommandMenuItemPayload';
import { type CommandMenuItemDefinition } from '@/command-menu-item/types/CommandMenuItemDefinition';

export const getCommandMenuItemNavigationPaths = (
  commandMenuItems: Pick<CommandMenuItemDefinition, 'payload'>[],
): string[] =>
  commandMenuItems.flatMap(({ payload }) =>
    isDefined(payload) && isPathCommandMenuItemPayload(payload)
      ? [payload.path]
      : [],
  );
