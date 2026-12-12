import { ENJAZ_FORCE_CURRENT_VERSION } from 'src/engine/core-modules/upgrade/constants/enjaz-force-current-version.constant';
import { ENJAZ_FORCE_NEXT_VERSIONS } from 'src/engine/core-modules/upgrade/constants/enjaz-force-next-versions.constant';
import { ENJAZ_FORCE_PREVIOUS_VERSIONS } from 'src/engine/core-modules/upgrade/constants/enjaz-force-previous-versions.constant';

export const ENJAZ_FORCE_ALL_VERSIONS = [
  ...ENJAZ_FORCE_PREVIOUS_VERSIONS,
  ENJAZ_FORCE_CURRENT_VERSION,
  ...ENJAZ_FORCE_NEXT_VERSIONS,
] as const;

export type EnjazForceAllVersion = (typeof ENJAZ_FORCE_ALL_VERSIONS)[number];
