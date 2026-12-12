import { type OAuthClientMetadata } from '@modelcontextprotocol/client';

import { buildAppOAuthCallbackUrl } from 'src/engine/core-modules/application/connection-provider/utils/build-callback-url.util';
import { ENJAZ_FORCE_CURRENT_VERSION } from 'src/engine/core-modules/upgrade/constants/enjaz-force-current-version.constant';

const ENJAZ_FORCE_WEBSITE_URL = 'https://enjaz-force.com';
const ENJAZ_FORCE_LOGO_PATH = '/images/icons/ios/192.png';

export const buildOAuthDiscoveryClientMetadata = ({
  serverUrl,
  frontendUrl,
}: {
  serverUrl: string;
  frontendUrl: string;
}): OAuthClientMetadata => ({
  client_name: 'ENJAZ FORCE',
  client_uri: ENJAZ_FORCE_WEBSITE_URL,
  logo_uri: new URL(ENJAZ_FORCE_LOGO_PATH, frontendUrl).toString(),
  software_id: 'enjaz-force',
  software_version: ENJAZ_FORCE_CURRENT_VERSION,
  redirect_uris: [buildAppOAuthCallbackUrl(serverUrl)],
  grant_types: ['authorization_code', 'refresh_token'],
  response_types: ['code'],
  token_endpoint_auth_method: 'none',
});
