import { isDefined } from 'enjaz-force-shared/utils';

import { type RemoteEntry } from '@/config/types/config-file.type';
import { type RemoteCredentials } from '@/config/types/remote-credentials.type';

export const replaceRemoteCredentials = ({
  remote,
  credentials,
}: {
  remote: RemoteEntry;
  credentials: RemoteCredentials;
}): RemoteEntry => {
  const {
    apiKey: _apiKey,
    enjazForceCLIAccessToken: _accessToken,
    enjazForceCLIRefreshToken: _refreshToken,
    enjazForceCLIRegistrationClientId: _clientId,
    ...preservedFields
  } = remote;

  return {
    ...preservedFields,
    ...(credentials.kind === 'apiKey'
      ? { apiKey: credentials.apiKey }
      : {
          enjazForceCLIAccessToken: credentials.accessToken,
          enjazForceCLIRegistrationClientId: credentials.clientId,
          ...(isDefined(credentials.refreshToken)
            ? { enjazForceCLIRefreshToken: credentials.refreshToken }
            : {}),
        }),
  };
};
