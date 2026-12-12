import { CACHE_MANAGER, Cache, CacheModule } from '@nestjs/cache-manager';
import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { cacheStorageModuleFactory } from 'src/engine/core-modules/cache-storage/cache-storage.module-factory';
import { FlushCacheCommand } from 'src/engine/core-modules/cache-storage/commands/flush-cache.command';
import { CacheStorageService } from 'src/engine/core-modules/cache-storage/services/cache-storage.service';
import { CacheStorageNamespace } from 'src/engine/core-modules/cache-storage/types/cache-storage-namespace.enum';
import { EnjazForceConfigService } from 'src/engine/core-modules/enjaz-force-config/enjaz-force-config.service';

@Global()
@Module({
  imports: [
    CacheModule.registerAsync({
      isGlobal: true,
      imports: [ConfigModule],
      useFactory: cacheStorageModuleFactory,
      inject: [EnjazForceConfigService],
    }),
  ],
  providers: [
    ...Object.values(CacheStorageNamespace).map((cacheStorageNamespace) => ({
      provide: cacheStorageNamespace,
      useFactory: (
        cacheManager: Cache,
        enjazForceConfigService: EnjazForceConfigService,
      ) => {
        return new CacheStorageService(
          cacheManager,
          cacheStorageNamespace,
          enjazForceConfigService.get('REDIS_CACHE_PREFIX'),
        );
      },
      inject: [CACHE_MANAGER, EnjazForceConfigService],
    })),
    FlushCacheCommand,
  ],
  exports: Object.values(CacheStorageNamespace),
})
export class CacheStorageModule {}
