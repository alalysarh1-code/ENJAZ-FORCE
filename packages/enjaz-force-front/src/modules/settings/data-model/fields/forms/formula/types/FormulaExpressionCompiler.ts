import {
  type FieldMetadataFormulaEvaluation,
  type ExpressionCompilationResult,
} from 'enjaz-force-shared/types';

export type FormulaExpressionCompiler = (args: {
  expression: string;
  evaluation?: FieldMetadataFormulaEvaluation;
}) => ExpressionCompilationResult;
