import { getWorkspaceMemberNameOrEmail } from 'enjaz-force-shared/workspace';

import { type InboxDirectMessageMember } from '@/inbox/types/InboxDirectMessageMember';
import { type PartialWorkspaceMember } from '@/settings/roles/types/RoleWithPartialMembers';

export const getInboxDirectMessageMember = (
  workspaceMember: PartialWorkspaceMember,
): InboxDirectMessageMember => ({
  workspaceMemberId: workspaceMember.id,
  name: getWorkspaceMemberNameOrEmail(workspaceMember),
  avatarUrl: workspaceMember.avatarUrl,
});
