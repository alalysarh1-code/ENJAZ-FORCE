import { type ObjectRecord } from 'enjaz-force-shared/types';

export type PartialObjectRecordWithId = Partial<ObjectRecord> & { id: string };
