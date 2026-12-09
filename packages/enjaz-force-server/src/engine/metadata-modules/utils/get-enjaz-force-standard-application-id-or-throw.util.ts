import { ENJAZ_FORCE_STANDARD_APPLICATION_UNIVERSAL_IDENTIFIER } from 'enjaz-force-shared/application';
import { isDefined } from 'enjaz-force-shared/utils';

import {
  ApplicationException,
  ApplicationExceptionCode,
} from 'src/engine/core-modules/application/application.exception';
import { type FlatApplicationCacheMaps } from 'src/engine/core-modules/application/types/flat-application-cache-maps.type';

export const getEnjazForceStandardApplicationIdOrThrow = (
  flatApplicationMaps: FlatApplicationCacheMaps,
): string => {
  const enjazForceStandardApplicationId =
    flatApplicationMaps.idByUniversalIdentifier[
      ENJAZ_FORCE_STANDARD_APPLICATION_UNIVERSAL_IDENTIFIER
    ];

  if (!isDefined(enjazForceStandardApplicationId)) {
    throw new ApplicationException(
      'Could not find the enjaz-force-standard application in the workspace cache',
      ApplicationExceptionCode.APPLICATION_NOT_FOUND,
    );
  }

  return enjazForceStandardApplicationId;
};
