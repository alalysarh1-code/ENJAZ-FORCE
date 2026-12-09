import { getAppProviderByClassName } from 'test/integration/utils/get-app-provider-by-class-name.util';

import { type EnjazForceConfigService } from 'src/engine/core-modules/enjaz-force-config/enjaz-force-config.service';

export const mockCloudflareConfigured = () => {
  const enjazForceConfigService = getAppProviderByClassName<EnjazForceConfigService>(
    'EnjazForceConfigService',
  );
  const readConfig = enjazForceConfigService.get.bind(enjazForceConfigService);

  return jest
    .spyOn(enjazForceConfigService, 'get')
    .mockImplementation((key) =>
      key === 'CLOUDFLARE_API_KEY' ? 'cloudflare-api-key' : readConfig(key),
    );
};
