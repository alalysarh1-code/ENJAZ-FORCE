import { isNonEmptyString } from '@sniptt/guards';

import { EnjazForceConfigService } from 'src/engine/core-modules/enjaz-force-config/enjaz-force-config.service';

export const readIsPersonEnrichmentEnabled = (
  enjazForceConfigService: EnjazForceConfigService,
): boolean =>
  enjazForceConfigService.get('IS_ONBOARDING_AI_CHAT_ENABLED') &&
  isNonEmptyString(enjazForceConfigService.get('PEOPLE_DATA_LABS_API_KEY'));
