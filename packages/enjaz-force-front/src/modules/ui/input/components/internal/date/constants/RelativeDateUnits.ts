import { type RelativeDateFilterUnit } from 'enjaz-force-shared/utils';
import { doNotTranslate } from 'enjaz-force-shared/i18n';

export const RELATIVE_DATE_UNITS: RelativeDateFilterUnit[] = [
  doNotTranslate('DAY'),
  'WEEK',
  'MONTH',
  'QUARTER',
  'YEAR',
];
