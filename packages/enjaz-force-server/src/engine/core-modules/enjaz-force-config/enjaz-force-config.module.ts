import { type DynamicModule, Global, Module } from '@nestjs/common';

import { ConfigVariables } from 'src/engine/core-modules/enjaz-force-config/config-variables';
import { CONFIG_VARIABLES_INSTANCE_TOKEN } from 'src/engine/core-modules/enjaz-force-config/constants/config-variables-instance-tokens.constants';
import { DatabaseConfigModule } from 'src/engine/core-modules/enjaz-force-config/drivers/database-config.module';
import { ConfigGroupHashService } from 'src/engine/core-modules/enjaz-force-config/services/config-group-hash.service';
import { ConfigurableModuleClass } from 'src/engine/core-modules/enjaz-force-config/enjaz-force-config.module-definition';
import { EnjazForceConfigService } from 'src/engine/core-modules/enjaz-force-config/enjaz-force-config.service';

@Global()
@Module({})
export class EnjazForceConfigModule extends ConfigurableModuleClass {
  static forRoot(): DynamicModule {
    const isConfigVariablesInDbEnabled =
      process.env.IS_CONFIG_VARIABLES_IN_DB_ENABLED !== 'false';

    const imports = isConfigVariablesInDbEnabled
      ? [DatabaseConfigModule.forRoot()]
      : [];

    return {
      module: EnjazForceConfigModule,
      imports,
      providers: [
        EnjazForceConfigService,
        ConfigGroupHashService,
        {
          provide: CONFIG_VARIABLES_INSTANCE_TOKEN,
          useValue: new ConfigVariables(),
        },
      ],
      exports: [EnjazForceConfigService, ConfigGroupHashService],
    };
  }
}
