import { type AppConnection } from 'enjaz-force-sdk/logic-function';
import { isDefined } from 'enjaz-force-sdk/utils';

import { MeetException } from 'src/logic-functions/types/meet-exception.type';

export const getConnectionAccessTokenOrThrow = ({
  id,
  accessToken,
}: Pick<AppConnection, 'id' | 'accessToken'>): string => {
  if (!isDefined(accessToken)) {
    throw new MeetException({
      message: `Connection ${id} has no access token`,
      code: 'CONNECTION_WITHOUT_ACCESS_TOKEN',
    });
  }

  return accessToken;
};
