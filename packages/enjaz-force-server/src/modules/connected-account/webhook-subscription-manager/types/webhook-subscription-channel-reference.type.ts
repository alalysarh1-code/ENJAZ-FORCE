import { WebhookSubscriptionChannelType } from 'enjaz-force-shared/types';

export type WebhookSubscriptionChannelReference = {
  channelType: WebhookSubscriptionChannelType;
  channelId: string;
  workspaceId: string;
};
