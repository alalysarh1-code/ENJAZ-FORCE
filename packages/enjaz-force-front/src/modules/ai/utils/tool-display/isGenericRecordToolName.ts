import {
  GENERIC_RECORD_TOOL_OPERATION_BY_NAME,
  type GenericRecordToolName,
} from 'enjaz-force-shared/ai';

export const isGenericRecordToolName = (
  toolName: string,
): toolName is GenericRecordToolName =>
  Object.hasOwn(GENERIC_RECORD_TOOL_OPERATION_BY_NAME, toolName);
