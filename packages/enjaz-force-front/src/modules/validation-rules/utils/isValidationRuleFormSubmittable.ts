import { type ExpressionFieldDescriptor } from 'enjaz-force-shared/types';
import {
  compileValidationRuleExpression,
  isNonEmptyString,
} from 'enjaz-force-shared/utils';

import { type ValidationRuleFormValues } from '@/validation-rules/types/ValidationRuleFormValues';

export const isValidationRuleFormSubmittable = ({
  values,
  fields,
}: {
  values: ValidationRuleFormValues;
  fields: ExpressionFieldDescriptor[];
}): boolean =>
  isNonEmptyString(values.name.trim()) &&
  isNonEmptyString(values.message.trim()) &&
  compileValidationRuleExpression({ expression: values.expression, fields })
    .isValid;
