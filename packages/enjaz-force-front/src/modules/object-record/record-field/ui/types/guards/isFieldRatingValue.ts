import { RATING_VALUES } from 'enjaz-force-shared/constants';
import { type FieldRatingValue } from 'enjaz-force-shared/types';

export const isFieldRatingValue = (
  fieldValue: unknown,
): fieldValue is FieldRatingValue =>
  RATING_VALUES.includes(fieldValue as NonNullable<FieldRatingValue>);
