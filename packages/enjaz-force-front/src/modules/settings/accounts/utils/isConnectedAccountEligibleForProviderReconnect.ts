import { type ConnectedAccount } from '@/accounts/types/ConnectedAccount';
import { ConnectedAccountProvider } from 'enjaz-force-shared/types';
import { isDefined } from 'enjaz-force-shared/utils';

export const isConnectedAccountEligibleForProviderReconnect = (
  account: ConnectedAccount,
): boolean =>
  (account.provider === ConnectedAccountProvider.GOOGLE ||
    account.provider === ConnectedAccountProvider.MICROSOFT) &&
  (isDefined(account.authFailedAt) || isDefined(account.archivedAt));
