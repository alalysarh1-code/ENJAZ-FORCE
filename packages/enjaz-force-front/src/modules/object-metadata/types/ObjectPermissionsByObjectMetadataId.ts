import { type ObjectRecordsPermissions } from 'enjaz-force-shared/types';

export type ObjectPermissionsByObjectMetadataId = Record<
  string,
  ObjectRecordsPermissions
>;
