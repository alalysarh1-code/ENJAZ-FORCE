import { remapRecordPageUniversalIdentifiersToPre231 } from 'src/database/commands/upgrade-version-command/2-10/utils/remap-record-page-universal-identifiers-to-pre-2-31.util';
import { type EnjazForceStandardAllFlatEntityMaps } from 'src/engine/workspace-manager/enjaz-force-standard-application/types/enjaz-force-standard-all-flat-entity-maps.type';
import {
  type ComputeEnjazForceStandardApplicationAllFlatEntityMapsArgs,
  computeEnjazForceStandardApplicationAllFlatEntityMaps,
} from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/enjaz-force-standard-application-all-flat-entity-maps.constant';

// Standard definitions for upgrade commands that predate the 2-31 record-page
// reconcile: they run on workspaces whose rows still hold the pre-derivation
// universal identifiers, so the derived identifiers the shared constants now
// resolve to are remapped back to the pre-2.31 literals.
export const computeEnjazForceStandardApplicationAllFlatEntityMapsPre231 = (
  args: ComputeEnjazForceStandardApplicationAllFlatEntityMapsArgs,
): EnjazForceStandardAllFlatEntityMaps => {
  const { allFlatEntityMaps } =
    computeEnjazForceStandardApplicationAllFlatEntityMaps(args);

  return remapRecordPageUniversalIdentifiersToPre231(allFlatEntityMaps);
};
