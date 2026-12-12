import { type AppConnection } from 'enjaz-force-sdk/logic-function';
import { isDefined } from 'enjaz-force-sdk/utils';

export const isWorkingTeamsWorkspaceConnection = (
  connection: Pick<AppConnection, 'scope' | 'authFailedAt'>,
): boolean =>
  connection.scope === 'WORKSPACE' && !isDefined(connection.authFailedAt);
