/* @license Enterprise */

import { type ApplicationBillingPrice } from 'enjaz-force-shared/application';
import { assertUnreachable, isDefined } from 'enjaz-force-shared/utils';

export const computeApplicationPriceQuantity = ({
  per,
  workspaceMemberCount,
  connectedAccountCount,
}: {
  per: ApplicationBillingPrice['per'] | null;
  workspaceMemberCount: number;
  connectedAccountCount: number;
}): number => {
  if (!isDefined(per)) {
    return 1;
  }

  switch (per) {
    case 'WORKSPACE_MEMBER':
      return workspaceMemberCount;
    case 'CONNECTED_ACCOUNT':
      return connectedAccountCount;
    default:
      return assertUnreachable(per);
  }
};
