import {
  EnjazForceOrmException,
  EnjazForceOrmExceptionCode,
} from 'src/engine/enjaz-force-orm/exceptions/enjaz-force-orm.exception';
import {
  WorkspaceQueryExecutorException,
  WorkspaceQueryExecutorExceptionCode,
} from 'src/engine/workspace-query-executor/exceptions/workspace-query-executor.exception';

const ENJAZ_FORCE_ORM_CODE_BY_EXECUTOR_CODE: Record<
  WorkspaceQueryExecutorExceptionCode,
  EnjazForceOrmExceptionCode
> = {
  [WorkspaceQueryExecutorExceptionCode.QUERY_READ_TIMEOUT]:
    EnjazForceOrmExceptionCode.QUERY_READ_TIMEOUT,
  [WorkspaceQueryExecutorExceptionCode.TRANSIENT_DATABASE_ERROR]:
    EnjazForceOrmExceptionCode.TRANSIENT_DATABASE_ERROR,
  [WorkspaceQueryExecutorExceptionCode.DUPLICATE_ENTRY_DETECTED]:
    EnjazForceOrmExceptionCode.DUPLICATE_ENTRY_DETECTED,
  [WorkspaceQueryExecutorExceptionCode.INVALID_INPUT]:
    EnjazForceOrmExceptionCode.INVALID_INPUT,
  [WorkspaceQueryExecutorExceptionCode.MISSING_PARAMETER]:
    EnjazForceOrmExceptionCode.MISSING_PARAMETER,
  [WorkspaceQueryExecutorExceptionCode.INVALID_PARAMETER]:
    EnjazForceOrmExceptionCode.INVALID_PARAMETER,
  [WorkspaceQueryExecutorExceptionCode.MALFORMED_SQL]:
    EnjazForceOrmExceptionCode.MALFORMED_SQL,
  [WorkspaceQueryExecutorExceptionCode.UNSUPPORTED_OPERATION]:
    EnjazForceOrmExceptionCode.UNSUPPORTED_OPERATION,
};

export const toEnjazForceOrmException = (error: unknown): unknown => {
  if (!(error instanceof WorkspaceQueryExecutorException)) {
    return error;
  }

  const enjazForceOrmException = new EnjazForceOrmException(
    error.message,
    ENJAZ_FORCE_ORM_CODE_BY_EXECUTOR_CODE[error.code],
    { userFriendlyMessage: error.userFriendlyMessage },
  );

  return 'cause' in error
    ? Object.assign(enjazForceOrmException, { cause: error.cause })
    : enjazForceOrmException;
};
