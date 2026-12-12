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
  category: 'Product management',
  websiteUrl: 'https://github.com',
  termsUrl: 'https://www.enjaz-force.com/terms',
  emailSupport: 'contact@enjaz-force.com',
  issueReportUrl: 'https://github.com/enjaz-force/enjaz-force/issues',
  serverVariables: {
    GITHUB_CLIENT_ID: {
      description: 'Client ID of the ENJAZ FORCE GitHub App.',
      isSecret: false,
      isRequired: true,
    },
    GITHUB_CLIENT_SECRET: {
      description: 'Client secret of the ENJAZ FORCE GitHub App.',
      isSecret: true,
      isRequired: true,
    },
  },
});
