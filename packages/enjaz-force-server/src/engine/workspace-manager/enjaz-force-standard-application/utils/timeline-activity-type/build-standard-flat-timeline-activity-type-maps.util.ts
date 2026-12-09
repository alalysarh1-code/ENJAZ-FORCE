import { v4 } from 'uuid';

import { createEmptyFlatEntityMaps } from 'src/engine/metadata-modules/flat-entity/constant/create-empty-flat-entity-maps.constant';
import { type FlatEntityMaps } from 'src/engine/metadata-modules/flat-entity/types/flat-entity-maps.type';
import { addFlatEntityToFlatEntityMapsOrThrow } from 'src/engine/metadata-modules/flat-entity/utils/add-flat-entity-to-flat-entity-maps-or-throw.util';
import { type FlatTimelineActivityType } from 'src/engine/metadata-modules/flat-timeline-activity-type/types/flat-timeline-activity-type.type';
import { STANDARD_TIMELINE_ACTIVITY_TYPE_DEFINITIONS } from 'src/engine/metadata-modules/timeline-activity-type/constants/standard-timeline-activity-type-definitions.constant';
import { TimelineActivityTypeEntity } from 'src/engine/metadata-modules/timeline-activity-type/entities/timeline-activity-type.entity';
import { UpgradeAwareRepositoryState } from 'src/engine/enjaz-force-orm/upgrade-aware/upgrade-aware-repository-state';
import { ENJAZ_FORCE_STANDARD_APPLICATION } from 'src/engine/workspace-manager/enjaz-force-standard-application/constants/enjaz-force-standard-applications';
import { i18nLabel } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/i18n-label.util';

export const buildStandardFlatTimelineActivityTypeMaps = ({
  now,
  workspaceId,
  enjazForceStandardApplicationId,
  hiddenTimelineActivityTypeColumnPropertyNames = UpgradeAwareRepositoryState.getInstance().getHiddenColumnPropertyNames(
    TimelineActivityTypeEntity,
  ),
}: {
  now: string;
  workspaceId: string;
  enjazForceStandardApplicationId: string;
  hiddenTimelineActivityTypeColumnPropertyNames?: ReadonlySet<string>;
}): FlatEntityMaps<FlatTimelineActivityType> => {
  let flatTimelineActivityTypeMaps = createEmptyFlatEntityMaps();

  for (const definition of STANDARD_TIMELINE_ACTIVITY_TYPE_DEFINITIONS) {
    flatTimelineActivityTypeMaps = addFlatEntityToFlatEntityMapsOrThrow({
      flatEntity: {
        id: v4(),
        name: definition.name,
        label: i18nLabel(definition.label),
        action: definition.emit.on,
        icon: definition.icon,
        frontComponentUniversalIdentifier:
          hiddenTimelineActivityTypeColumnPropertyNames.has(
            'frontComponentUniversalIdentifier',
          )
            ? null
            : definition.frontComponentUniversalIdentifier,
        objectUniversalIdentifier: definition.emit.objectUniversalIdentifier,
        targetRelationFieldUniversalIdentifier:
          hiddenTimelineActivityTypeColumnPropertyNames.has(
            'targetRelationFieldUniversalIdentifier',
          )
            ? null
            : (definition.emit.through?.relationFieldUniversalIdentifier ??
              null),
        triggerFieldUniversalIdentifiers:
          hiddenTimelineActivityTypeColumnPropertyNames.has(
            'triggerFieldUniversalIdentifiers',
          )
            ? null
            : (definition.emit.through?.triggerFieldUniversalIdentifiers ??
              null),
        happensAtFieldUniversalIdentifier:
          hiddenTimelineActivityTypeColumnPropertyNames.has(
            'happensAtFieldUniversalIdentifier',
          )
            ? null
            : (definition.emit.through?.happensAtFieldUniversalIdentifier ??
              null),
        replacesTimelineActivityTypeUniversalIdentifier: null,
        isActive: true,
        overrides: null,
        workspaceId,
        applicationId: enjazForceStandardApplicationId,
        universalIdentifier: definition.universalIdentifier,
        applicationUniversalIdentifier:
          ENJAZ_FORCE_STANDARD_APPLICATION.universalIdentifier,
        createdAt: now,
        updatedAt: now,
      },
      flatEntityMaps: flatTimelineActivityTypeMaps,
    });
  }

  return flatTimelineActivityTypeMaps;
};
