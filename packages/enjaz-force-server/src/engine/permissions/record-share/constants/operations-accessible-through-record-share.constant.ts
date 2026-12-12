/* @license Enterprise */

import { type ObjectPermissionAction } from 'enjaz-force-shared/application';
import { type ObjectRecordsOperationType } from 'enjaz-force-shared/types';

export const OPERATIONS_ACCESSIBLE_THROUGH_RECORD_SHARE: {
  operationType: ObjectRecordsOperationType;
  objectPermissionAction: ObjectPermissionAction;
}[] = [
  { operationType: 'read', objectPermissionAction: 'canReadObjectRecords' },
  { operationType: 'update', objectPermissionAction: 'canUpdateObjectRecords' },
  {
    operationType: 'softDelete',
    objectPermissionAction: 'canSoftDeleteObjectRecords',
  },
  {
    operationType: 'destroy',
    objectPermissionAction: 'canDestroyObjectRecords',
  },
];
