import { type ConnectedAccount } from '@/accounts/types/ConnectedAccount';
import { getSendableEmailHandles } from 'enjaz-force-shared/utils';
import { type SelectOption } from 'enjaz-force-ui/primitives/input';

export const buildConnectedAccountSenderOptions = (
  accounts: Pick<ConnectedAccount, 'handle' | 'handleAliases'>[],
): SelectOption<string>[] => {
  const handles = accounts.flatMap((account) =>
    getSendableEmailHandles(account),
  );

  return [...new Set(handles)].map((handle) => ({
    label: handle,
    value: handle,
  }));
};
