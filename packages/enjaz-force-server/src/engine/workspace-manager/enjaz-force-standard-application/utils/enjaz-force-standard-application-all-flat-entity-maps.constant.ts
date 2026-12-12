import { isDefined } from 'enjaz-force-shared/utils';

import { createEmptyFlatEntityMaps } from 'src/engine/metadata-modules/flat-entity/constant/create-empty-flat-entity-maps.constant';
import { getMetadataFlatEntityMapsKey } from 'src/engine/metadata-modules/flat-entity/utils/get-metadata-flat-entity-maps-key.util';
import { ENJAZ_FORCE_STANDARD_ALL_METADATA_NAME } from 'src/engine/workspace-manager/enjaz-force-standard-application/constants/enjaz-force-standard-all-metadata-name.constant';
import { type EnjazForceStandardAllFlatEntityMaps } from 'src/engine/workspace-manager/enjaz-force-standard-application/types/enjaz-force-standard-all-flat-entity-maps.type';
import { buildStandardFlatAgentChatChannelMaps } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/agent-chat-channel/build-standard-flat-agent-chat-channel-maps.util';
import { buildStandardFlatFieldMetadataMaps } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/field-metadata/build-standard-flat-field-metadata-maps.util';
import { getStandardObjectMetadataRelatedEntityIds } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/get-standard-object-metadata-related-entity-ids.util';
import { WORKSPACE_CREATION_ONLY_WIDGET_TYPES } from 'src/engine/workspace-manager/enjaz-force-standard-application/constants/workspace-creation-only-widget-types.constant';
import { getStandardPageLayoutMetadataRelatedEntityIds } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/get-standard-page-layout-metadata-related-entity-ids.util';
import { buildStandardFlatFieldMetadataOptionMaps } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/field-metadata-option/build-standard-flat-field-metadata-option-maps.util';
import { buildStandardFlatIndexMetadataMaps } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/index/build-standard-flat-index-metadata-maps.util';
import { buildStandardFlatCommandMenuItemMaps } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/command-menu-item/build-standard-flat-command-menu-item-maps.util';
import { buildStandardFlatNavigationMenuItemMaps } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/navigation-menu-item/build-standard-flat-navigation-menu-item-maps.util';
import { buildStandardFlatObjectMetadataMaps } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/object-metadata/build-standard-flat-object-metadata-maps.util';
import { buildStandardFlatPageLayoutTabMetadataMaps } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/page-layout-tab/build-standard-flat-page-layout-tab-metadata-maps.util';
import { buildStandardFlatPageLayoutWidgetMetadataMaps } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/page-layout-widget/build-standard-flat-page-layout-widget-metadata-maps.util';
import { addFlatEntityToFlatEntityMapsOrThrow } from 'src/engine/metadata-modules/flat-entity/utils/add-flat-entity-to-flat-entity-maps-or-throw.util';
import { computeStandardRecordFormFlatEntities } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/page-layout/compute-standard-record-form-flat-entities.util';
import { buildStandardFlatPageLayoutMetadataMaps } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/page-layout/build-standard-flat-page-layout-metadata-maps.util';
import { buildStandardFlatRelatedRecordPathMaps } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/related-record-path/build-standard-flat-related-record-path-maps.util';
import { buildStandardFlatPermissionFlagMetadataMaps } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/permission-flag/build-standard-flat-permission-flag-metadata-maps.util';
import { buildStandardFlatSearchFieldMetadataMaps } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/search-field-metadata/build-standard-flat-search-field-metadata-maps.util';
import { buildStandardFlatSkillMetadataMaps } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/skill-metadata/build-standard-flat-skill-metadata-maps.util';
import { buildStandardFlatTimelineActivityTypeMaps } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/timeline-activity-type/build-standard-flat-timeline-activity-type-maps.util';
import { buildStandardFlatViewFieldMetadataMaps } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/view-field/build-standard-flat-view-field-metadata-maps.util';
import { buildStandardFlatViewFieldGroupMetadataMaps } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/view-field-group/build-standard-flat-view-field-group-metadata-maps.util';
import { buildStandardFlatViewFilterMetadataMaps } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/view-filter/build-standard-flat-view-filter-metadata-maps.util';
import { buildStandardFlatViewGroupMetadataMaps } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/view-group/build-standard-flat-view-group-metadata-maps.util';
import { buildStandardFlatViewMetadataMaps } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/view/build-standard-flat-view-metadata-maps.util';
import { type IdByUniversalIdentifierByMetadataName } from 'src/engine/workspace-manager/workspace-migration/services/utils/enrich-create-workspace-migration-action-with-ids.util';

export type ComputeEnjazForceStandardApplicationAllFlatEntityMapsArgs = {
  now: string;
  workspaceId: string;
  enjazForceStandardApplicationId: string;
  isWorkspaceCreation?: boolean;
};

export const computeEnjazForceStandardApplicationAllFlatEntityMaps = ({
  now,
  workspaceId,
  enjazForceStandardApplicationId,
  isWorkspaceCreation = false,
}: ComputeEnjazForceStandardApplicationAllFlatEntityMapsArgs): {
  allFlatEntityMaps: EnjazForceStandardAllFlatEntityMaps;
  // TODO remove once all metadatas has fully been universal migrated
  idByUniversalIdentifierByMetadataName: IdByUniversalIdentifierByMetadataName;
} => {
  const standardObjectMetadataRelatedEntityIds =
    getStandardObjectMetadataRelatedEntityIds();

  const flatObjectMetadataMaps = buildStandardFlatObjectMetadataMaps({
    now,
    workspaceId,
    standardObjectMetadataRelatedEntityIds,
    enjazForceStandardApplicationId,
    dependencyFlatEntityMaps: {
      flatFieldMetadataMaps: createEmptyFlatEntityMaps(),
    },
  });

  const flatFieldMetadataMaps = buildStandardFlatFieldMetadataMaps({
    now,
    workspaceId,
    standardObjectMetadataRelatedEntityIds,
    dependencyFlatEntityMaps: {
      flatObjectMetadataMaps,
    },
    enjazForceStandardApplicationId,
  });

  const flatFieldMetadataOptionMaps = buildStandardFlatFieldMetadataOptionMaps({
    now,
    workspaceId,
    enjazForceStandardApplicationId,
    dependencyFlatEntityMaps: { flatFieldMetadataMaps },
  });

  const flatIndexMaps = buildStandardFlatIndexMetadataMaps({
    dependencyFlatEntityMaps: {
      flatFieldMetadataMaps,
      flatObjectMetadataMaps,
    },
    now,
    standardObjectMetadataRelatedEntityIds,
    workspaceId,
    enjazForceStandardApplicationId,
  });

  const flatSearchFieldMetadataMaps = buildStandardFlatSearchFieldMetadataMaps({
    dependencyFlatEntityMaps: {
      flatFieldMetadataMaps,
      flatObjectMetadataMaps,
    },
    now,
    standardObjectMetadataRelatedEntityIds,
    workspaceId,
    enjazForceStandardApplicationId,
  });

  const flatViewMaps = buildStandardFlatViewMetadataMaps({
    dependencyFlatEntityMaps: {
      flatFieldMetadataMaps,
      flatObjectMetadataMaps,
    },
    now,
    standardObjectMetadataRelatedEntityIds,
    enjazForceStandardApplicationId,
    workspaceId,
  });

  const flatViewGroupMaps = buildStandardFlatViewGroupMetadataMaps({
    dependencyFlatEntityMaps: {
      flatFieldMetadataMaps,
      flatViewMaps,
    },
    now,
    standardObjectMetadataRelatedEntityIds,
    enjazForceStandardApplicationId,
    workspaceId,
  });

  const flatViewFilterGroupMaps = createEmptyFlatEntityMaps();

  const flatViewFieldGroupMaps = buildStandardFlatViewFieldGroupMetadataMaps({
    dependencyFlatEntityMaps: {
      flatViewMaps,
    },
    now,
    standardObjectMetadataRelatedEntityIds,
    enjazForceStandardApplicationId,
    workspaceId,
  });

  const flatViewFilterMaps = buildStandardFlatViewFilterMetadataMaps({
    dependencyFlatEntityMaps: {
      flatFieldMetadataMaps,
      flatFieldMetadataOptionMaps,
      flatViewMaps,
      flatViewFilterGroupMaps,
    },
    now,
    standardObjectMetadataRelatedEntityIds,
    enjazForceStandardApplicationId,
    workspaceId,
  });

  const flatViewFieldMaps = buildStandardFlatViewFieldMetadataMaps({
    dependencyFlatEntityMaps: {
      flatObjectMetadataMaps,
      flatFieldMetadataMaps,
      flatFieldMetadataOptionMaps,
      flatViewMaps,
      flatViewFieldGroupMaps,
    },
    now,
    standardObjectMetadataRelatedEntityIds,
    enjazForceStandardApplicationId,
    workspaceId,
  });

  const flatPermissionFlagMaps = buildStandardFlatPermissionFlagMetadataMaps({
    now,
    workspaceId,
    enjazForceStandardApplicationId,
  });

  const flatAgentMaps = createEmptyFlatEntityMaps();

  const flatSkillMaps = buildStandardFlatSkillMetadataMaps({
    now,
    workspaceId,
    enjazForceStandardApplicationId,
    standardObjectMetadataRelatedEntityIds,
    dependencyFlatEntityMaps: undefined,
  });

  const standardPageLayoutMetadataRelatedEntityIds =
    getStandardPageLayoutMetadataRelatedEntityIds();

  const flatPageLayoutMaps = buildStandardFlatPageLayoutMetadataMaps({
    now,
    workspaceId,
    enjazForceStandardApplicationId,
    standardObjectMetadataRelatedEntityIds,
    standardPageLayoutMetadataRelatedEntityIds,
  });

  const excludedWidgetTypes = isWorkspaceCreation
    ? []
    : WORKSPACE_CREATION_ONLY_WIDGET_TYPES;

  const flatPageLayoutTabMaps = buildStandardFlatPageLayoutTabMetadataMaps({
    now,
    workspaceId,
    enjazForceStandardApplicationId,
    standardPageLayoutMetadataRelatedEntityIds,
    excludedWidgetTypes,
  });

  const flatPageLayoutWidgetMaps =
    buildStandardFlatPageLayoutWidgetMetadataMaps({
      now,
      workspaceId,
      enjazForceStandardApplicationId,
      standardObjectMetadataRelatedEntityIds,
      standardPageLayoutMetadataRelatedEntityIds,
      excludedWidgetTypes,
    });

  const standardRecordFormFlatEntities = computeStandardRecordFormFlatEntities({
    now,
    workspaceId,
    enjazForceStandardApplicationId,
    flatObjectMetadataMaps,
    flatFieldMetadataMaps,
  });

  const flatPageLayoutMapsWithRecordForms =
    standardRecordFormFlatEntities.flatPageLayouts.reduce(
      (flatEntityMaps, flatEntity) =>
        addFlatEntityToFlatEntityMapsOrThrow({ flatEntity, flatEntityMaps }),
      flatPageLayoutMaps,
    );

  const flatPageLayoutTabMapsWithRecordForms =
    standardRecordFormFlatEntities.flatPageLayoutTabs.reduce(
      (flatEntityMaps, flatEntity) =>
        addFlatEntityToFlatEntityMapsOrThrow({ flatEntity, flatEntityMaps }),
      flatPageLayoutTabMaps,
    );

  const flatPageLayoutWidgetMapsWithRecordForms =
    standardRecordFormFlatEntities.flatPageLayoutWidgets.reduce(
      (flatEntityMaps, flatEntity) =>
        addFlatEntityToFlatEntityMapsOrThrow({ flatEntity, flatEntityMaps }),
      flatPageLayoutWidgetMaps,
    );

  const flatNavigationMenuItemMaps = buildStandardFlatNavigationMenuItemMaps({
    now,
    workspaceId,
    enjazForceStandardApplicationId,
    dependencyFlatEntityMaps: {
      flatViewMaps,
    },
  });

  const flatCommandMenuItemMaps = buildStandardFlatCommandMenuItemMaps({
    now,
    workspaceId,
    enjazForceStandardApplicationId,
    dependencyFlatEntityMaps: {
      flatObjectMetadataMaps,
    },
  });

  const flatTimelineActivityTypeMaps =
    buildStandardFlatTimelineActivityTypeMaps({
      now,
      workspaceId,
      enjazForceStandardApplicationId,
    });

  const flatAgentChatChannelMaps = buildStandardFlatAgentChatChannelMaps({
    now,
    workspaceId,
    enjazForceStandardApplicationId,
  });

  const flatRelatedRecordPathMaps = buildStandardFlatRelatedRecordPathMaps({
    now,
    workspaceId,
    enjazForceStandardApplicationId,
    standardObjectMetadataRelatedEntityIds,
    dependencyFlatEntityMaps: {
      flatFieldMetadataMaps,
    },
  });

  const allFlatEntityMaps: EnjazForceStandardAllFlatEntityMaps = {
    flatViewFieldMaps,
    flatViewFieldGroupMaps,
    flatViewFilterMaps,
    flatViewGroupMaps,
    flatViewMaps,
    flatIndexMaps,
    flatSearchFieldMetadataMaps,
    flatFieldMetadataMaps,
    flatFieldMetadataOptionMaps,
    flatObjectMetadataMaps,
    flatNavigationMenuItemMaps,
    flatPermissionFlagMaps,
    flatAgentMaps,
    flatSkillMaps,
    flatPageLayoutMaps: flatPageLayoutMapsWithRecordForms,
    flatPageLayoutTabMaps: flatPageLayoutTabMapsWithRecordForms,
    flatPageLayoutWidgetMaps: flatPageLayoutWidgetMapsWithRecordForms,
    flatCommandMenuItemMaps,
    flatTimelineActivityTypeMaps,
    flatAgentChatChannelMaps,
    flatRelatedRecordPathMaps,
  };

  const idByUniversalIdentifierByMetadataName: IdByUniversalIdentifierByMetadataName =
    {};

  for (const metadataName of ENJAZ_FORCE_STANDARD_ALL_METADATA_NAME) {
    const flatEntityMapsKey = getMetadataFlatEntityMapsKey(metadataName);
    const flatEntityMaps = allFlatEntityMaps[flatEntityMapsKey];

    const idByUniversalIdentifier = Object.fromEntries(
      Object.entries(flatEntityMaps.universalIdentifierById)
        .filter((entry): entry is [string, string] => isDefined(entry[1]))
        .map(([id, universalIdentifier]) => [universalIdentifier, id]),
    );

    if (Object.keys(idByUniversalIdentifier).length > 0) {
      idByUniversalIdentifierByMetadataName[metadataName] =
        idByUniversalIdentifier;
    }
  }

  return {
    allFlatEntityMaps,
    idByUniversalIdentifierByMetadataName,
  };
};
