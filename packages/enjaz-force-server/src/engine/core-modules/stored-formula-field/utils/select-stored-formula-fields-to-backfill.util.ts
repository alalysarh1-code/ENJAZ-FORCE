import { isFormulaEvaluationWrittenToColumn } from 'enjaz-force-shared/utils';

import { type CompiledFormulaField } from 'src/engine/metadata-modules/formula-field/types/compiled-formula-field.type';
import { COMPUTED_COLUMN_RECORD_ALIAS } from 'src/engine/enjaz-force-orm/table-shape/constants/computed-column-record-alias.constant';

// The requested formulas, plus every written formula of the same record reading one of them, directly or not
export const selectStoredFormulaFieldsToBackfill = ({
  formulaFields,
  formulaFieldMetadataIds,
}: {
  formulaFields: CompiledFormulaField[];
  formulaFieldMetadataIds: string[];
}): CompiledFormulaField[] => {
  const writtenFormulaFields = formulaFields.filter(({ evaluation }) =>
    isFormulaEvaluationWrittenToColumn(evaluation),
  );
  const selectedFieldMetadataIds = new Set(formulaFieldMetadataIds);
  let previousSize: number;

  do {
    previousSize = selectedFieldMetadataIds.size;

    for (const { dependencies, flatFieldMetadata } of writtenFormulaFields) {
      const readsSelectedField = dependencies.some(
        ({ alias, fieldMetadataId }) =>
          alias === COMPUTED_COLUMN_RECORD_ALIAS &&
          selectedFieldMetadataIds.has(fieldMetadataId),
      );

      if (readsSelectedField) {
        selectedFieldMetadataIds.add(flatFieldMetadata.id);
      }
    }
  } while (selectedFieldMetadataIds.size > previousSize);

  return writtenFormulaFields.filter(({ flatFieldMetadata }) =>
    selectedFieldMetadataIds.has(flatFieldMetadata.id),
  );
};
