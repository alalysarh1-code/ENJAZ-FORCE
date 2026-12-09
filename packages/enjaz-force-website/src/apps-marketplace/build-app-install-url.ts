const DEFAULT_ENJAZ_FORCE_APP_BASE_URL = 'https://app.enjaz-force.com';

export const buildAppInstallUrl = (universalIdentifier: string): string => {
  const baseUrl =
    process.env.ENJAZ_FORCE_APP_BASE_URL ?? DEFAULT_ENJAZ_FORCE_APP_BASE_URL;

  const returnToPath = `/settings/applications/available/${universalIdentifier}`;

  return `${baseUrl.replace(/\/$/, '')}/?returnToPath=${encodeURIComponent(returnToPath)}`;
};
