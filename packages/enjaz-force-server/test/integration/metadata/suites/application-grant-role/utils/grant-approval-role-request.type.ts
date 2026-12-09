import { type RoleManifest } from 'enjaz-force-shared/application';

export type GrantApprovalRoleRequest = Pick<
  RoleManifest,
  'recordsPermissions'
> &
  Partial<
    Pick<
      RoleManifest,
      | 'permissionFlagUniversalIdentifiers'
      | 'canUpdateAllSettings'
      | 'canAccessAllTools'
      | 'canAccessAllAgentChatChannels'
    >
  >;
