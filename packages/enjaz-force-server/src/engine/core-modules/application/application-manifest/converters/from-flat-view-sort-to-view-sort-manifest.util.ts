import { type ViewSortManifest } from 'enjaz-force-shared/application';
import { isDefined } from 'enjaz-force-shared/utils';

import { type UniversalFlatViewSort } from 'src/engine/workspace-manager/workspace-migration/universal-flat-entity/types/universal-flat-view-sort.type';

export const fromFlatViewSortToViewSortManifest = ({
  flatViewSort,
}: {
  flatViewSort: UniversalFlatViewSort;
}): ViewSortManifest => ({
  universalIdentifier: flatViewSort.universalIdentifier,
  fieldMetadataUniversalIdentifier:
    flatViewSort.fieldMetadataUniversalIdentifier,
  direction: flatViewSort.direction,
  ...(isDefined(flatViewSort.subFieldName)
    ? { subFieldName: flatViewSort.subFieldName }
    : {}),
  ...(isDefined(flatViewSort.relationTargetFieldMetadataUniversalIdentifier)
    ? {
        relationTargetFieldMetadataUniversalIdentifier:
          flatViewSort.relationTargetFieldMetadataUniversalIdentifier,
      }
    : {}),
});
