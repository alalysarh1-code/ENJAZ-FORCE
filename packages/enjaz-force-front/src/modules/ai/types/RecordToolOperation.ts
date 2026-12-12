import { type DatabaseCrudOperation } from 'enjaz-force-shared/ai';

export type RecordToolOperation = {
  operation: DatabaseCrudOperation;
  objectName: string;
};
