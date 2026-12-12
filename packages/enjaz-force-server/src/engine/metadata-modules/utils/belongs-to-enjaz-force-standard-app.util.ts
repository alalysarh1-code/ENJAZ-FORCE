import { ENJAZ_FORCE_STANDARD_APPLICATION } from 'src/engine/workspace-manager/enjaz-force-standard-application/constants/enjaz-force-standard-applications';
import { type UniversalSyncableFlatEntity } from 'src/engine/workspace-manager/workspace-migration/universal-flat-entity/types/universal-flat-entity-from.type';

export const belongsToEnjazForceStandardApp = <
  T extends UniversalSyncableFlatEntity,
>({
  applicationUniversalIdentifier,
}: T) =>
  applicationUniversalIdentifier ===
  ENJAZ_FORCE_STANDARD_APPLICATION.universalIdentifier;
