import {
  EnjazForceOrmException,
  EnjazForceOrmExceptionCode,
} from 'src/engine/enjaz-force-orm/exceptions/enjaz-force-orm.exception';
import { toEnjazForceOrmException } from 'src/engine/enjaz-force-orm/utils/to-enjaz-force-orm-exception.util';
import {
  WorkspaceQueryExecutorException,
  WorkspaceQueryExecutorExceptionCode,
} from 'src/engine/workspace-query-executor/exceptions/workspace-query-executor.exception';

describe('toEnjazForceOrmException', () => {
  it.each(Object.values(WorkspaceQueryExecutorExceptionCode))(
    'keeps the code, message and user friendly message of %s',
    (code) => {
      const error = new WorkspaceQueryExecutorException({
        message: 'message',
        code,
      });

      const result = toEnjazForceOrmException(error);

      expect(result).toBeInstanceOf(EnjazForceOrmException);
      expect(result).toMatchObject({
        code: EnjazForceOrmExceptionCode[code],
        message: 'message',
        userFriendlyMessage: error.userFriendlyMessage,
      });
    },
  );

  it('keeps the cause', () => {
    const cause = new Error('pg error');
    const error = Object.assign(
      new WorkspaceQueryExecutorException({
        message: 'message',
        code: WorkspaceQueryExecutorExceptionCode.INVALID_INPUT,
      }),
      { cause },
    );

    expect(toEnjazForceOrmException(error)).toHaveProperty('cause', cause);
  });

  it('returns any other error unchanged', () => {
    const error = new Error('other');

    expect(toEnjazForceOrmException(error)).toBe(error);
  });
});
