import { type ProviderMetadata } from 'ai';
import { type RunAgentMessage } from 'enjaz-force-shared/application';

export type RunAgentMessageWithProviderMetadata = RunAgentMessage & {
  providerMetadata?: ProviderMetadata;
};
