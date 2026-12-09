import { type AppConnection } from 'enjaz-force-sdk/logic-function';
import { isDefined } from 'enjaz-force-sdk/utils';

export const getConnectionAccessTokenOrThrow = (
  connection: Pick<AppConnection, 'id' | 'accessToken'>,
): string => {
  if (!isDefined(connection.accessToken)) {
    throw new Error(`Connection ${connection.id} has no access token`);
  }

  return connection.accessToken;
};
