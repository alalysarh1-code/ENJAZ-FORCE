import { isNonEmptyString } from '@sniptt/guards';
import { type ExpressionFieldDescriptor } from 'enjaz-force-shared/types';
import { getFormulaEvaluationFromBindings } from 'enjaz-force-shared/utils';

import { type FormulaExpressionCompiler } from '@/settings/data-model/fields/forms/formula/types/FormulaExpressionCompiler';

export const isAggregatingFormulaExpression = ({
  expression,
  fields,
  compile,
}: {
  expression: string;
  fields: ExpressionFieldDescriptor[];
  compile: FormulaExpressionCompiler;
}): boolean => {
  if (!isNonEmptyString(expression)) {
    return false;
  }

  const compilation = compile({ expression });

  return (
    compilation.isValid &&
    getFormulaEvaluationFromBindings({
      bindings: compilation.bindings,
      fields,
    }) === 'STORED'
  );
};
