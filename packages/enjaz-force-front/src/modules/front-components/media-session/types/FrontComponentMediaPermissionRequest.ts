import { type ApplicationCapability } from 'enjaz-force-shared/application';

export type FrontComponentMediaPermissionRequest = {
  capabilities: ApplicationCapability[];
  abortSignal: AbortSignal;
  resolve: (grantedCapabilities: string[] | null) => void;
};
