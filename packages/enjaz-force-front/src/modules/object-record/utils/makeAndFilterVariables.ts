import { type RecordGqlOperationFilter } from 'enjaz-force-shared/types';
import { isDefined } from 'enjaz-force-shared/utils';

export const makeAndFilterVariables = (
  filters: (RecordGqlOperationFilter | undefined)[],
): RecordGqlOperationFilter | undefined => {
  const definedFilters = filters.filter(isDefined);

  if (!definedFilters.length) {
    return undefined;
  }

  return definedFilters.length === 1
    ? definedFilters[0]
    : { and: definedFilters };
};
