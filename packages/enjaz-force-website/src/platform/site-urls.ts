// Sections and data files never inline external URLs.
export const SITE_URLS: Record<
  | 'appWelcome'
  | 'calBooking'
  | 'discord'
  | 'docsApi'
  | 'docsDevelopers'
  | 'docsGettingStarted'
  | 'docsMcp'
  | 'docsSelfHost'
  | 'docsSelfHostLicense'
  | 'docsUserGuide'
  | 'github'
  | 'githubIssues'
  | 'linkedin'
  | 'trustCenter'
  | 'x',
  string
> = {
  appWelcome: 'https://app.enjaz-force.com/welcome',
  calBooking: 'https://cal.com/forms/f7841033-0a20-4958-8c92-4e34ec128a81',
  discord: 'https://discord.gg/cx5n4Jzs57',
  docsApi: 'https://docs.enjaz-force.com/developers/extend/api',
  docsDevelopers: 'https://docs.enjaz-force.com/developers/introduction',
  docsGettingStarted: 'https://docs.enjaz-force.com/getting-started/introduction',
  docsMcp: 'https://docs.enjaz-force.com/user-guide/ai/capabilities/mcp',
  docsSelfHost:
    'https://docs.enjaz-force.com/developers/self-host/capabilities/docker-compose',
  docsSelfHostLicense:
    'https://docs.enjaz-force.com/user-guide/billing/capabilities/pricing-plans#get-an-organization-key',
  docsUserGuide: 'https://docs.enjaz-force.com/user-guide/introduction',
  github: 'https://github.com/enjaz-force/enjaz-force',
  githubIssues: 'https://github.com/enjaz-force/enjaz-force/issues',
  linkedin: 'https://www.linkedin.com/company/enjaz-force',
  trustCenter: 'https://trust.enjaz-force.com',
  x: 'https://x.com/enjaz-force',
};
