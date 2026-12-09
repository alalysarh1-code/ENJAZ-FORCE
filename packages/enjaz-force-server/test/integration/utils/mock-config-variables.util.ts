import { getAppProviderByClassName } from 'test/integration/utils/get-app-provider-by-class-name.util';

import { type ConfigVariables } from 'src/engine/core-modules/enjaz-force-config/config-variables';
import { EnjazForceConfigService } from 'src/engine/core-modules/enjaz-force-config/enjaz-force-config.service';

export const mockConfigVariables = (overrides: Partial<ConfigVariables>) => {
  const enjazForceConfigService = getAppProviderByClassName<EnjazForceConfigService>(
    'EnjazForceConfigService',
  );
  // Reads through the prototype so a second call does not wrap the first mock.
  const readConfig =
    EnjazForceConfigService.prototype.get.bind(enjazForceConfigService);

  jest
    .spyOn(enjazForceConfigService, 'get')
    .mockImplementation((key) =>
      key in overrides ? overrides[key] : readConfig(key),
    );
};
