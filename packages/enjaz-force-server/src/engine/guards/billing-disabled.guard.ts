import {
  type CanActivate,
  type ExecutionContext,
  Injectable,
} from '@nestjs/common';

import { EnjazForceConfigService } from 'src/engine/core-modules/enjaz-force-config/enjaz-force-config.service';

@Injectable()
export class BillingDisabledGuard implements CanActivate {
  constructor(private readonly enjazForceConfigService: EnjazForceConfigService) {}

  canActivate(_context: ExecutionContext): boolean {
    return !this.enjazForceConfigService.isBillingEnabled();
  }
}
