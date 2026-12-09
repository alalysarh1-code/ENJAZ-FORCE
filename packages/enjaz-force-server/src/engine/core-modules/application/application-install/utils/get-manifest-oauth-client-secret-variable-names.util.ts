import { type Manifest } from 'enjaz-force-shared/application';
import { isDefined } from 'enjaz-force-shared/utils';

export const getManifestOAuthClientSecretVariableNames = (
  manifest: Pick<Manifest, 'connectionProviders'>,
): string[] => {
  if (!isDefined(manifest.connectionProviders)) {
    return [];
  }

  return manifest.connectionProviders.flatMap((connectionProvider) =>
    connectionProvider.type === 'oauth'
      ? [connectionProvider.oauth.clientSecretVariable]
      : [],
  );
};
