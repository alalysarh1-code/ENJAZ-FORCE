import { ENJAZ_FORCE_STANDARD_APPLICATION_UNIVERSAL_IDENTIFIER } from 'enjaz-force-shared/application';
import { isDefined } from 'enjaz-force-shared/utils';

type ApplicationLike = {
  universalIdentifier?: string | null;
};

export const isEnjazForceStandardApplication = (
  application: ApplicationLike | null | undefined,
): boolean =>
  isDefined(application?.universalIdentifier) &&
  application.universalIdentifier ===
    ENJAZ_FORCE_STANDARD_APPLICATION_UNIVERSAL_IDENTIFIER;
