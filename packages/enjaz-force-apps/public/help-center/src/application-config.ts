import { defineApplication } from 'enjaz-force-sdk/define';

import {
  APP_DESCRIPTION,
  APP_DISPLAY_NAME,
  APPLICATION_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineApplication({
  universalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
  displayName: APP_DISPLAY_NAME,
  description: APP_DESCRIPTION,
  logo: 'public/logo.svg',
  author: 'ENJAZ FORCE',
  category: 'Productivity',
  websiteUrl:
    'https://github.com/enjaz-force/enjaz-force/tree/main/packages/enjaz-force-apps/public/help-center',
  termsUrl: 'https://www.enjaz-force.com/terms',
  emailSupport: 'contact@enjaz-force.com',
  issueReportUrl: 'https://github.com/enjaz-force/enjaz-force/issues',
});
