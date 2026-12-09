import { type RoleManifest } from 'enjaz-force-shared/application';

export type BaseAccessRolePrincipal =
  | { type: 'userWorkspace'; userWorkspaceId: string }
  // TODO(@charlesBochet): remove the API key channel visibility exemption after 2026-11-30
  | { type: 'apiKeys' };

export type UnreadableNestedFieldDeclaration = {
  objectUniversalIdentifier: string;
  fieldUniversalIdentifier: string;
  sourceFieldUniversalIdentifier: string;
};

export type PrincipalBaseAccessRole = {
  principal: BaseAccessRolePrincipal;
  recordsPermissions: RoleManifest['recordsPermissions'];
  unreadableNestedFields?: UnreadableNestedFieldDeclaration[];
};
