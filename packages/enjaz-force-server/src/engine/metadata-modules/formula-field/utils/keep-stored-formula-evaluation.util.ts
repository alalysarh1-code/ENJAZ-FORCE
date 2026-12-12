import { type FieldMetadataFormula } from 'enjaz-force-shared/types';
import { isFormulaEvaluationWrittenToColumn } from 'enjaz-force-shared/utils';

// A missing evaluation means QUERY_TIME
export const keepStoredFormulaEvaluation = (
  evaluation: FieldMetadataFormula['evaluation'],
): Pick<FieldMetadataFormula, 'evaluation'> =>
  isFormulaEvaluationWrittenToColumn(evaluation) ? { evaluation } : {};
