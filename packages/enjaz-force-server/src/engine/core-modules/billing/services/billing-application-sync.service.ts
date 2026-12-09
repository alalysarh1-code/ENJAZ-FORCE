/* @license Enterprise */

import { Injectable } from '@nestjs/common';

import { UPDATE_SUBSCRIPTION_QUANTITY_JOB_RETRY_OPTIONS } from 'src/engine/core-modules/billing/constants/update-subscription-quantity-job-retry-options.constant';
import { SYNC_SUBSCRIPTION_APPLICATIONS_JOB_NAME } from 'src/engine/core-modules/billing/constants/sync-subscription-applications-job-name.constant';
import { type SyncSubscriptionApplicationsJobData } from 'src/engine/core-modules/billing/jobs/sync-subscription-applications.job';
import { InjectMessageQueue } from 'src/engine/core-modules/message-queue/decorators/message-queue.decorator';
import { MessageQueue } from 'src/engine/core-modules/message-queue/message-queue.constants';
import { MessageQueueService } from 'src/engine/core-modules/message-queue/services/message-queue.service';
import { EnjazForceConfigService } from 'src/engine/core-modules/enjaz-force-config/enjaz-force-config.service';

@Injectable()
export class BillingApplicationSyncService {
  constructor(
    @InjectMessageQueue(MessageQueue.billingQueue)
    private readonly messageQueueService: MessageQueueService,
    private readonly enjazForceConfigService: EnjazForceConfigService,
  ) {}

  isApplicationBillingActive(): boolean {
    return this.enjazForceConfigService.get('IS_BILLING_ENABLED');
  }

  async enqueueApplicationsSync({
    workspaceId,
  }: {
    workspaceId: string;
  }): Promise<void> {
    if (!this.isApplicationBillingActive()) {
      return;
    }

    await this.messageQueueService.add<SyncSubscriptionApplicationsJobData>(
      SYNC_SUBSCRIPTION_APPLICATIONS_JOB_NAME,
      { workspaceId },
      {
        ...UPDATE_SUBSCRIPTION_QUANTITY_JOB_RETRY_OPTIONS,
        workspaceId,
        isWorkspaceJob: true,
      },
    );
  }
}
