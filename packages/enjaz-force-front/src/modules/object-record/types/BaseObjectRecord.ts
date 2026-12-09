import { type ObjectRecord as SharedObjectRecord } from 'enjaz-force-shared/types';

export type BaseObjectRecord = SharedObjectRecord & {
  __typename: string;
};
