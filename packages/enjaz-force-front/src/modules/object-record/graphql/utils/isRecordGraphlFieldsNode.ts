import { type RecordGqlFields } from 'enjaz-force-shared/types';
import {
  isDefined,
  isRecordGqlFieldsRelationWithArguments,
} from 'enjaz-force-shared/utils';

export const isRecordGqlFieldsNode = (
  recordGql: RecordGqlFields[string] | boolean | undefined,
): recordGql is RecordGqlFields =>
  isDefined(recordGql) &&
  typeof recordGql === 'object' &&
  recordGql !== null &&
  !Array.isArray(recordGql) &&
  !isRecordGqlFieldsRelationWithArguments(recordGql);
