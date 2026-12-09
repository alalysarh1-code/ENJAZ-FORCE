import { type ActorMetadata } from 'enjaz-force-shared/types';

import { type UserWorkspaceAuthContext } from 'src/engine/core-modules/auth/types/workspace-auth-context.type';

export type RunAsWorkspaceMemberContext = {
  actorMetadata: ActorMetadata;
  authContext: UserWorkspaceAuthContext;
  roleIds: string[];
};
