import { applyLegacyAgentChatNameAndJoinColumnNameToFlatFieldMetadata } from 'src/database/commands/upgrade-version-command/2-42/utils/apply-legacy-agent-chat-name-and-join-column-name-to-flat-field-metadata.util';
import { applyLegacyAgentChatNameToFlatIndexMetadata } from 'src/database/commands/upgrade-version-command/2-42/utils/apply-legacy-agent-chat-name-to-flat-index-metadata.util';
import { applyLegacyAgentChatNamesToFlatObjectMetadata } from 'src/database/commands/upgrade-version-command/2-42/utils/apply-legacy-agent-chat-names-to-flat-object-metadata.util';
import { applyLegacyAgentChatOpenRecordInToFlatObjectMetadata } from 'src/database/commands/upgrade-version-command/2-42/utils/apply-legacy-agent-chat-open-record-in-to-flat-object-metadata.util';
import { transformEachFlatEntityInFlatEntityMaps } from 'src/database/commands/upgrade-version-command/2-42/utils/transform-each-flat-entity-in-flat-entity-maps.util';
import {
  type ComputeEnjazForceStandardApplicationAllFlatEntityMapsArgs,
  computeEnjazForceStandardApplicationAllFlatEntityMaps,
} from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/enjaz-force-standard-application-all-flat-entity-maps.constant';

export const computeEnjazForceStandardApplicationAllFlatEntityMapsWithLegacyAgentChatNames =
  (
    computeEnjazForceStandardApplicationAllFlatEntityMapsArgs: ComputeEnjazForceStandardApplicationAllFlatEntityMapsArgs,
  ): ReturnType<typeof computeEnjazForceStandardApplicationAllFlatEntityMaps> => {
    const {
      allFlatEntityMaps: allFlatEntityMapsWithCurrentNames,
      idByUniversalIdentifierByMetadataName,
    } = computeEnjazForceStandardApplicationAllFlatEntityMaps(
      computeEnjazForceStandardApplicationAllFlatEntityMapsArgs,
    );

    return {
      idByUniversalIdentifierByMetadataName,
      allFlatEntityMaps: {
        ...allFlatEntityMapsWithCurrentNames,
        flatObjectMetadataMaps: transformEachFlatEntityInFlatEntityMaps({
          flatEntityMaps:
            allFlatEntityMapsWithCurrentNames.flatObjectMetadataMaps,
          transformFlatEntity: (flatObjectMetadata) =>
            applyLegacyAgentChatOpenRecordInToFlatObjectMetadata(
              applyLegacyAgentChatNamesToFlatObjectMetadata(flatObjectMetadata),
            ),
        }),
        flatFieldMetadataMaps: transformEachFlatEntityInFlatEntityMaps({
          flatEntityMaps:
            allFlatEntityMapsWithCurrentNames.flatFieldMetadataMaps,
          transformFlatEntity:
            applyLegacyAgentChatNameAndJoinColumnNameToFlatFieldMetadata,
        }),
        flatIndexMaps: transformEachFlatEntityInFlatEntityMaps({
          flatEntityMaps: allFlatEntityMapsWithCurrentNames.flatIndexMaps,
          transformFlatEntity: applyLegacyAgentChatNameToFlatIndexMetadata,
        }),
      },
    };
  };
