import { isDefined } from 'enjaz-force-shared/utils';
import { v4 } from 'uuid';

import { createEmptyFlatEntityMaps } from 'src/engine/metadata-modules/flat-entity/constant/create-empty-flat-entity-maps.constant';
import { type FlatEntityMaps } from 'src/engine/metadata-modules/flat-entity/types/flat-entity-maps.type';
import { addFlatEntityToFlatEntityMapsOrThrow } from 'src/engine/metadata-modules/flat-entity/utils/add-flat-entity-to-flat-entity-maps-or-throw.util';
import { type FlatFieldMetadataOption } from 'src/engine/metadata-modules/flat-field-metadata-option/types/flat-field-metadata-option.type';
import { buildUniversalFlatFieldMetadataOptionsForField } from 'src/engine/metadata-modules/flat-field-metadata-option/utils/build-universal-flat-field-metadata-options-for-field.util';
import { type FlatFieldMetadata } from 'src/engine/metadata-modules/flat-field-metadata/types/flat-field-metadata.type';
import { ENJAZ_FORCE_STANDARD_APPLICATION } from 'src/engine/workspace-manager/enjaz-force-standard-application/constants/enjaz-force-standard-applications';

export const buildStandardFlatFieldMetadataOptionMaps = ({
  now,
  workspaceId,
  enjazForceStandardApplicationId,
  dependencyFlatEntityMaps: { flatFieldMetadataMaps },
}: {
  now: string;
  workspaceId: string;
  enjazForceStandardApplicationId: string;
  dependencyFlatEntityMaps: {
    flatFieldMetadataMaps: FlatEntityMaps<FlatFieldMetadata>;
  };
}): FlatEntityMaps<FlatFieldMetadataOption> => {
  let flatFieldMetadataOptionMaps: FlatEntityMaps<FlatFieldMetadataOption> =
    createEmptyFlatEntityMaps();

  for (const flatFieldMetadata of Object.values(
    flatFieldMetadataMaps.byUniversalIdentifier,
  )) {
    if (!isDefined(flatFieldMetadata)) {
      continue;
    }

    for (const universalFlatFieldMetadataOption of buildUniversalFlatFieldMetadataOptionsForField(
      {
        universalFlatFieldMetadata: flatFieldMetadata,
        applicationUniversalIdentifier:
          ENJAZ_FORCE_STANDARD_APPLICATION.universalIdentifier,
        now,
      },
    )) {
      flatFieldMetadataOptionMaps = addFlatEntityToFlatEntityMapsOrThrow({
        flatEntity: {
          ...universalFlatFieldMetadataOption,
          id: v4(),
          workspaceId,
          applicationId: enjazForceStandardApplicationId,
          fieldMetadataId: flatFieldMetadata.id,
        },
        flatEntityMaps: flatFieldMetadataOptionMaps,
      });
    }
  }

  return flatFieldMetadataOptionMaps;
};
