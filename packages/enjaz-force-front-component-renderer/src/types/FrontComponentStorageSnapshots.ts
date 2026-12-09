import { type FrontComponentStorageType } from 'enjaz-force-sdk/front-component';

export type FrontComponentStorageSnapshots = Record<
  FrontComponentStorageType,
  Record<string, string>
>;
