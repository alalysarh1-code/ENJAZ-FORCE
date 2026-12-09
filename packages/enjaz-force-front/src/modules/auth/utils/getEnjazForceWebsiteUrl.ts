import {
  DOCUMENTATION_DEFAULT_LANGUAGE,
  DOCUMENTATION_SUPPORTED_LANGUAGES,
  type DocumentationSupportedLanguage,
} from 'enjaz-force-shared/constants';

const ENJAZ_FORCE_WEBSITE_HREF = 'https://enjaz-force.com';

type EnjazForceWebsitePage = 'terms' | 'privacy-policy';

export const getEnjazForceWebsiteUrl = (
  locale: string,
  page: EnjazForceWebsitePage,
): string => {
  const language = new Intl.Locale(locale).language;

  const isLocalizedWebsitePath =
    language !== DOCUMENTATION_DEFAULT_LANGUAGE &&
    DOCUMENTATION_SUPPORTED_LANGUAGES.some(
      (supportedLanguage: DocumentationSupportedLanguage) =>
        supportedLanguage === language,
    );

  const url = new URL(
    isLocalizedWebsitePath ? `/${language}/${page}` : `/${page}`,
    ENJAZ_FORCE_WEBSITE_HREF,
  );

  return url.toString();
};
