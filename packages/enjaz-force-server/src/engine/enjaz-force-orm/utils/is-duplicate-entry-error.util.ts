import {
  EnjazForceOrmException,
  EnjazForceOrmExceptionCode,
} from 'src/engine/enjaz-force-orm/exceptions/enjaz-force-orm.exception';

export const isDuplicateEntryError = (error: unknown): boolean =>
  error instanceof EnjazForceOrmException &&
  error.code === EnjazForceOrmExceptionCode.DUPLICATE_ENTRY_DETECTED;
