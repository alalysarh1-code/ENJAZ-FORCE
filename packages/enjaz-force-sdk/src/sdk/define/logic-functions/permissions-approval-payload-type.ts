import { type PermissionsApprovalPayload } from 'enjaz-force-shared/application';

export type {
  ApprovedPermissions,
  ApprovedRecordsPermissions,
  PermissionsApprovalPayload,
} from 'enjaz-force-shared/application';

export type PermissionsApprovalHandler = (
  payload: PermissionsApprovalPayload,
) => any | Promise<any>;
