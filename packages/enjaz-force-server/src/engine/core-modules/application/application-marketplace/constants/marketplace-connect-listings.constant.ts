import { MARKETPLACE_APP_MCP_SERVER_URL_PLACEHOLDER } from 'enjaz-force-shared/application';

import { MARKETPLACE_CONNECT_LISTING_UNIVERSAL_IDENTIFIERS } from 'src/engine/core-modules/application/application-marketplace/constants/marketplace-connect-listing-universal-identifiers.constant';
import { type MarketplaceConnectListing } from 'src/engine/core-modules/application/application-marketplace/types/marketplace-connect-listing.type';
import { ENJAZ_FORCE_CLI_APPLICATION_REGISTRATION } from 'src/engine/workspace-manager/enjaz-force-standard-application/constants/enjaz-force-cli-application-registration.constant';

export const MARKETPLACE_CONNECT_LISTINGS: MarketplaceConnectListing[] = [
  {
    universalIdentifier:
      MARKETPLACE_CONNECT_LISTING_UNIVERSAL_IDENTIFIERS.CLAUDE,
    name: 'Claude',
    description:
      'Search, create and update your ENJAZ FORCE records from a Claude conversation.',
    aboutDescription:
      'Connect Claude to ENJAZ FORCE to work with your records from a conversation. Each member connects their own Claude account, and Claude acts with that member’s permissions.',
    author: 'Anthropic',
    category: 'Productivity',
    logoPath: '/images/oauth-clients/claude.webp',
    coverImagePath: '/images/oauth-clients/covers/claude.webp',
    websiteUrl: 'https://claude.ai',
    connectUrl: `https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=ENJAZ FORCE&connectorUrl=${MARKETPLACE_APP_MCP_SERVER_URL_PLACEHOLDER}`,
  },
  {
    universalIdentifier:
      MARKETPLACE_CONNECT_LISTING_UNIVERSAL_IDENTIFIERS.CHATGPT,
    name: 'ChatGPT',
    description:
      'Search, create and update your ENJAZ FORCE records from a ChatGPT conversation.',
    aboutDescription:
      'Connect ChatGPT to ENJAZ FORCE to work with your records from a conversation. Each member connects their own ChatGPT account, and ChatGPT acts with that member’s permissions.',
    author: 'OpenAI',
    category: 'Productivity',
    logoPath: '/images/oauth-clients/chatgpt.webp',
    coverImagePath: '/images/oauth-clients/covers/chatgpt.webp',
    websiteUrl: 'https://chatgpt.com',
    connectUrl:
      'https://chatgpt.com/apps/enjaz-force/asdk_app_6a0ac8d7e28c8191a58ea65bb0ca3d5c',
  },
  {
    universalIdentifier:
      MARKETPLACE_CONNECT_LISTING_UNIVERSAL_IDENTIFIERS.ENJAZ_FORCE_CLI,
    name: ENJAZ_FORCE_CLI_APPLICATION_REGISTRATION.name,
    description: 'Build, run and deploy ENJAZ FORCE apps from your terminal.',
    aboutDescription:
      'The ENJAZ FORCE CLI scaffolds an app, runs it against your workspace while you develop, and deploys it. You sign in from the terminal, and the CLI acts with your permissions.',
    author: 'ENJAZ FORCE',
    category: 'Developer tools',
    logoPath: '/images/oauth-clients/enjaz-force-cli.svg',
    coverImagePath: '/images/oauth-clients/covers/enjaz-force-cli.webp',
    websiteUrl:
      'https://docs.enjaz-force.com/developers/extend/apps/getting-started/quick-start',
    connectUrl:
      'https://docs.enjaz-force.com/developers/extend/apps/getting-started/quick-start',
  },
];
