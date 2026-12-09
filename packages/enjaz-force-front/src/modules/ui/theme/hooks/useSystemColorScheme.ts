import { useMediaQuery } from 'enjaz-force-ui/utilities';
import { type ColorScheme } from '@/ui/theme/types/ColorScheme';
import { doNotTranslate } from 'enjaz-force-shared/i18n';

export const useSystemColorScheme = (): ColorScheme =>
  useMediaQuery(doNotTranslate('(prefers-color-scheme: dark)'))
    ? doNotTranslate('Dark')
    : doNotTranslate('Light');
