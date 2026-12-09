import { APP_LOCALES, SOURCE_LOCALE } from 'enjaz-force-shared/translations';
import { normalizeLocale } from 'enjaz-force-shared/utils';

export const getDictationLanguage = (
  workspaceMemberLocale?: string | null,
): string => {
  const locale = normalizeLocale(workspaceMemberLocale ?? null);

  return locale === APP_LOCALES['pseudo-en'] ? SOURCE_LOCALE : locale;
};
