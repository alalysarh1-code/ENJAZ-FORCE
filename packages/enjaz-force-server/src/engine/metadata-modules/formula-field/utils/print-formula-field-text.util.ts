import {
  type FieldMetadataFormula,
  type ExpressionFieldDescriptor,
} from 'enjaz-force-shared/types';
import { isDefined, printFieldMetadataFormula } from 'enjaz-force-shared/utils';

import { keepStoredFormulaEvaluation } from 'src/engine/metadata-modules/formula-field/utils/keep-stored-formula-evaluation.util';

export const printFormulaFieldText = ({
  formula,
  fields,
}: {
  formula: FieldMetadataFormula | null;
  fields: ExpressionFieldDescriptor[];
}): FieldMetadataFormula | null => {
  const { expression, currencyCodeExpression } = printFieldMetadataFormula({
    formula,
    fields,
  });

  if (!isDefined(expression)) {
    return null;
  }

  return {
    expression,
    ...(isDefined(currencyCodeExpression) ? { currencyCodeExpression } : {}),
    ...keepStoredFormulaEvaluation(formula?.evaluation),
  };
};
