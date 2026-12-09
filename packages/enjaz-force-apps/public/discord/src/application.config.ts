import { defineApplication } from 'enjaz-force-sdk/define';

import {
  APPLICATION_UNIVERSAL_IDENTIFIER,
  DISCORD_BOT_TOKEN_VARIABLE_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineApplication({
  universalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
  displayName: 'ENJAZ FORCE Discord',
  description:
    'Connect Discord to ENJAZ FORCE. Workflow steps post, update, and delete bot messages and add reactions using a Discord bot token shared across the deployment.',
  logoUrl: 'public/enjaz-force-discord.svg',
  author: 'ENJAZ FORCE',
  category: 'Communication',
  websiteUrl: 'https://docs.enjaz-force.com/developers/extend/apps/getting-started',
  termsUrl: 'https://www.enjaz-force.com/terms',
  emailSupport: 'contact@enjaz-force.com',
  issueReportUrl: 'https://github.com/enjaz-force/enjaz-force/issues',
  applicationVariables: {
    DISCORD_BOT_TOKEN: {
      universalIdentifier: DISCORD_BOT_TOKEN_VARIABLE_UNIVERSAL_IDENTIFIER,
      label: 'Discord bot token',
      description:
        'Bot token from your Discord application (Developer Portal → Bot tab → Reset Token). Used with the `Bot` auth prefix to call the Discord REST API. The same token authenticates the bot across every guild it has been invited to.',
      isSecret: true,
    },
  },
});
