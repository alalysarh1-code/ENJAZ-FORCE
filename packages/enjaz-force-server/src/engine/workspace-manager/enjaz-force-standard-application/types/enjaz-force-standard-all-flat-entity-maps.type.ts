import { type AllFlatEntityMaps } from 'src/engine/metadata-modules/flat-entity/types/all-flat-entity-maps.type';
import { type MetadataToFlatEntityMapsKey } from 'src/engine/metadata-modules/flat-entity/types/metadata-to-flat-entity-maps-key.type';
import { type ENJAZ_FORCE_STANDARD_ALL_METADATA_NAME } from 'src/engine/workspace-manager/enjaz-force-standard-application/constants/enjaz-force-standard-all-metadata-name.constant';

export type EnjazForceStandardAllFlatEntityMaps = Pick<
  AllFlatEntityMaps,
  MetadataToFlatEntityMapsKey<
    (typeof ENJAZ_FORCE_STANDARD_ALL_METADATA_NAME)[number]
  >
>;
