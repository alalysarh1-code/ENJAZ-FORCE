import {
  type EnjazForceOrmException,
  EnjazForceOrmExceptionCode,
} from 'src/engine/enjaz-force-orm/exceptions/enjaz-force-orm.exception';

// Codes that describe a problem with the caller's input rather than a server
// fault; the API layers surface them as user input errors (400) instead of 500
export const isEnjazForceOrmUserInputError = (
  error: EnjazForceOrmException,
): boolean => {
  switch (error.code) {
    case EnjazForceOrmExceptionCode.INVALID_INPUT:
    case EnjazForceOrmExceptionCode.INVALID_PARAMETER:
    case EnjazForceOrmExceptionCode.UNKNOWN_OBJECT:
    case EnjazForceOrmExceptionCode.UNKNOWN_COLUMN:
    case EnjazForceOrmExceptionCode.UNKNOWN_RELATION:
    case EnjazForceOrmExceptionCode.UNSUPPORTED_OPERATION:
    case EnjazForceOrmExceptionCode.TOO_MANY_RECORDS_TO_UPDATE:
    case EnjazForceOrmExceptionCode.ENTITY_NOT_FOUND:
    case EnjazForceOrmExceptionCode.DUPLICATE_ENTRY_DETECTED:
    case EnjazForceOrmExceptionCode.CONNECT_RECORD_NOT_FOUND:
    case EnjazForceOrmExceptionCode.CONNECT_NOT_ALLOWED:
    case EnjazForceOrmExceptionCode.CONNECT_UNIQUE_CONSTRAINT_ERROR:
      return true;
    default:
      return false;
  }
};
