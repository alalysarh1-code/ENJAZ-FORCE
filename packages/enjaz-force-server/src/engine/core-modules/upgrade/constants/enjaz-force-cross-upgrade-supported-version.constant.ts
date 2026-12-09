import { ENJAZ_FORCE_CURRENT_VERSION } from 'src/engine/core-modules/upgrade/constants/enjaz-force-current-version.constant';
import { ENJAZ_FORCE_PREVIOUS_VERSIONS } from 'src/engine/core-modules/upgrade/constants/enjaz-force-previous-versions.constant';

export const ENJAZ_FORCE_CROSS_UPGRADE_SUPPORTED_VERSIONS = [
  ...ENJAZ_FORCE_PREVIOUS_VERSIONS,
  ENJAZ_FORCE_CURRENT_VERSION,
] as const;

export type EnjazForceCrossUpgradeSupportedVersion =
  (typeof ENJAZ_FORCE_CROSS_UPGRADE_SUPPORTED_VERSIONS)[number];
