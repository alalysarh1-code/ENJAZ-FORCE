import {
  type FilterableAndTSVectorFieldType,
  type RecordFilterOperand,
} from 'enjaz-force-shared/types';
import { getFilterOperandsForFilterableFieldType } from 'enjaz-force-shared/utils';

export const getRecordFilterOperands = ({
  filterType,
  subFieldName,
}: {
  filterType: FilterableAndTSVectorFieldType;
  subFieldName?: string | null | undefined;
}): readonly RecordFilterOperand[] => {
  return getFilterOperandsForFilterableFieldType({
    filterType,
    subFieldName,
  });
};
