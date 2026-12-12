import { isNonEmptyString } from '@sniptt/guards';

import { EnjazForceConfigService } from 'src/engine/core-modules/enjaz-force-config/enjaz-force-config.service';

// Enrichment is only worth running when something consumes it and the provider
// can actually answer, so callers can skip the round-trip entirely.
export const readIsCompanyEnrichmentEnabled = (
  enjazForceConfigService: EnjazForceConfigService,
): boolean => {
  const hasConsumer =
    enjazForceConfigService.get('IS_ONBOARDING_AI_CHAT_ENABLED') ||
    enjazForceConfigService.get('IS_BILLING_ENABLED');

  return (
    hasConsumer &&
    isNonEmptyString(enjazForceConfigService.get('PEOPLE_DATA_LABS_API_KEY'))
  );
};
