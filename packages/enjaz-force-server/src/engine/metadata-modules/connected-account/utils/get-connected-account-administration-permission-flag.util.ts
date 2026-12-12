import { PermissionFlagType } from 'enjaz-force-shared/constants';
import { ConnectedAccountProvider } from 'enjaz-force-shared/types';

export const getConnectedAccountAdministrationPermissionFlag = (
  provider: ConnectedAccountProvider,
): PermissionFlagType =>
  provider === ConnectedAccountProvider.APP
    ? PermissionFlagType.APPLICATIONS
    : PermissionFlagType.WORKSPACE;
