import { ENJAZ_FORCE_STANDARD_APPLICATION_UNIVERSAL_IDENTIFIER } from 'enjaz-force-shared/application';
import { isDefined } from 'enjaz-force-shared/utils';

import { EngineComponentKey } from 'src/engine/metadata-modules/command-menu-item/enums/engine-component-key.enum';
import { type FlatCommandMenuItem } from 'src/engine/metadata-modules/flat-command-menu-item/types/flat-command-menu-item.type';

export const findSystemReadableObjectNavigationCommandMenuItems = ({
  flatCommandMenuItems,
  systemReadableObjectMetadataIds,
}: {
  flatCommandMenuItems: (FlatCommandMenuItem | undefined)[];
  systemReadableObjectMetadataIds: Set<string>;
}): FlatCommandMenuItem[] =>
  flatCommandMenuItems.filter(
    (flatCommandMenuItem): flatCommandMenuItem is FlatCommandMenuItem =>
      isDefined(flatCommandMenuItem) &&
      flatCommandMenuItem.engineComponentKey ===
        EngineComponentKey.NAVIGATION &&
      flatCommandMenuItem.applicationUniversalIdentifier ===
        ENJAZ_FORCE_STANDARD_APPLICATION_UNIVERSAL_IDENTIFIER &&
      isDefined(flatCommandMenuItem.navigationTargetObjectMetadataId) &&
      systemReadableObjectMetadataIds.has(
        flatCommandMenuItem.navigationTargetObjectMetadataId,
      ),
  );
