/* @license Enterprise */

import { isDefined } from 'enjaz-force-shared/utils';

import { getRelatedRecordPathFieldMetadataUniversalIdentifiers } from 'src/engine/metadata-modules/related-record-path/utils/get-related-record-path-field-metadata-universal-identifiers.util';
import { computeEnjazForceStandardApplicationAllFlatEntityMaps } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/enjaz-force-standard-application-all-flat-entity-maps.constant';

const WORKSPACE_ID = '20202020-1111-4111-8111-111111111111';
const ENJAZ_FORCE_STANDARD_APPLICATION_ID = '20202020-2222-4222-8222-222222222222';
const NOW = '2024-01-01T00:00:00.000Z';

const computeStandardFlatEntityMaps = () =>
  computeEnjazForceStandardApplicationAllFlatEntityMaps({
    now: NOW,
    workspaceId: WORKSPACE_ID,
    enjazForceStandardApplicationId: ENJAZ_FORCE_STANDARD_APPLICATION_ID,
  }).allFlatEntityMaps;

describe('Standard related record paths', () => {
  const {
    flatObjectMetadataMaps,
    flatFieldMetadataMaps,
    flatRelatedRecordPathMaps,
  } = computeStandardFlatEntityMaps();

  it('declares the standard paths and their inherent flag', () => {
    const describedPaths = Object.values(
      flatRelatedRecordPathMaps.byUniversalIdentifier,
    )
      .filter(isDefined)
      .map((flatRelatedRecordPath) => {
        const objectName =
          flatObjectMetadataMaps.byUniversalIdentifier[
            flatRelatedRecordPath.objectMetadataUniversalIdentifier
          ]?.nameSingular;
        const fieldNames =
          getRelatedRecordPathFieldMetadataUniversalIdentifiers(
            flatRelatedRecordPath,
          ).map(
            (universalIdentifier) =>
              flatFieldMetadataMaps.byUniversalIdentifier[universalIdentifier]
                ?.name,
          );

        return `${[objectName, ...fieldNames].join('.')} ${flatRelatedRecordPath.isInherent ? 'inherent' : 'regular'}`;
      })
      .sort();

    expect(describedPaths).toMatchSnapshot();
  });

  it('keeps the same universal identifiers across computations', () => {
    expect(
      Object.keys(
        computeStandardFlatEntityMaps().flatRelatedRecordPathMaps
          .byUniversalIdentifier,
      ),
    ).toEqual(Object.keys(flatRelatedRecordPathMaps.byUniversalIdentifier));
  });
});
