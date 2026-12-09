import { type AllMetadataName } from 'enjaz-force-shared/metadata';

import { type MetadataValidationRelatedUniversalFlatEntityMaps } from 'src/engine/metadata-modules/flat-entity/types/metadata-related-types.type';
import { type StandardObjectMetadataRelatedEntityIds } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/get-standard-object-metadata-related-entity-ids.util';
import { type ComputeEnjazForceStandardApplicationAllFlatEntityMapsArgs } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/enjaz-force-standard-application-all-flat-entity-maps.constant';

export type StandardBuilderArgs<T extends AllMetadataName> = {
  standardObjectMetadataRelatedEntityIds: StandardObjectMetadataRelatedEntityIds;
  dependencyFlatEntityMaps: MetadataValidationRelatedUniversalFlatEntityMaps<T>;
} & ComputeEnjazForceStandardApplicationAllFlatEntityMapsArgs;
