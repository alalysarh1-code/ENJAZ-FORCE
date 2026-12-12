import { type ConnectedAccount } from '@/accounts/types/ConnectedAccount';
import { ConnectedAccountProvider } from 'enjaz-force-shared/types';

export const isPersonalConnectedAccount = ({
  account,
  userWorkspaceId,
}: {
  account: Pick<ConnectedAccount, 'scope' | 'userWorkspaceId'> & {
    provider: string;
  };
  userWorkspaceId: string;
}) =>
  account.userWorkspaceId === userWorkspaceId &&
  (account.provider !== ConnectedAccountProvider.APP ||
    account.scope === 'USER');
