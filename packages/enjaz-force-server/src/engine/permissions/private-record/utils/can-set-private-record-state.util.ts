/* @license Enterprise */

import { FeatureFlagKey } from 'enjaz-force-shared/types';

export const canSetPrivateRecordState = ({
  featureFlagsMap,
}: {
  featureFlagsMap: Partial<Record<FeatureFlagKey, boolean>>;
}): boolean =>
  featureFlagsMap[FeatureFlagKey.IS_PRIVATE_RECORDS_ENABLED] ?? false;
