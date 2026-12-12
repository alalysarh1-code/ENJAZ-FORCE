import { type RecordGqlOperationFilter } from 'enjaz-force-shared/types';

export type InaccessibleFieldsOnMatchingRecords = {
  fieldMetadataIds: string[];
  recordFilter: RecordGqlOperationFilter;
};
