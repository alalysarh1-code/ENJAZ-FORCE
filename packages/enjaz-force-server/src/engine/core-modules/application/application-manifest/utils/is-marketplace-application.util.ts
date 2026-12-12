import { ENJAZ_FORCE_STANDARD_APPLICATION_UNIVERSAL_IDENTIFIER } from 'enjaz-force-shared/application';

import { type ApplicationRegistrationSourceType } from 'src/engine/core-modules/application/application-registration/enums/application-registration-source-type.enum';
import { isOAuthOnlyApplication } from 'src/engine/core-modules/application/utils/is-oauth-only-application.util';

export const isMarketplaceApplication = ({
  universalIdentifier,
  sourceType,
  workspaceCustomApplicationUniversalIdentifier,
}: {
  universalIdentifier: string;
  sourceType: ApplicationRegistrationSourceType;
  workspaceCustomApplicationUniversalIdentifier: string;
}): boolean =>
  universalIdentifier !== workspaceCustomApplicationUniversalIdentifier &&
  universalIdentifier !== ENJAZ_FORCE_STANDARD_APPLICATION_UNIVERSAL_IDENTIFIER &&
  !isOAuthOnlyApplication({ sourceType });
