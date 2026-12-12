/* @license Enterprise */

import { type ExpressionNode } from 'enjaz-force-shared/expression';
import { type ExpressionFieldDescriptor } from 'enjaz-force-shared/types';
import {
  compileValidationRuleExpression,
  parseExpressionNode,
  resolveExpressionFieldReferences,
} from 'enjaz-force-shared/utils';

export const compileValidationRuleTree = ({
  expression,
  fields,
  isParseOnly = false,
}: {
  expression: string;
  fields: ExpressionFieldDescriptor[];
  isParseOnly?: boolean;
}):
  | { isValid: true; tree: ExpressionNode }
  | { isValid: false; errorMessage: string } => {
  if (!isParseOnly) {
    const compilation = compileValidationRuleExpression({ expression, fields });

    if (!compilation.isValid) {
      return { isValid: false, errorMessage: compilation.errorMessage };
    }
  }

  const parsing = parseExpressionNode(expression);

  if (!parsing.isValid) {
    return { isValid: false, errorMessage: parsing.errorMessage };
  }

  return {
    isValid: true,
    tree: resolveExpressionFieldReferences({ node: parsing.node, fields }),
  };
};
