import { type PartialWorkspaceMember } from '@/settings/roles/types/RoleWithPartialMembers';
import { getWorkspaceMemberNameOrEmail } from 'enjaz-force-shared/workspace';
import { Avatar } from 'enjaz-force-ui/primitives/data-display';
import { type SelectOption } from 'enjaz-force-ui/primitives/input';

export const getConditionalAvailabilityWorkspaceMemberOptions = ({
  workspaceMembers,
}: {
  workspaceMembers: Pick<
    PartialWorkspaceMember,
    'id' | 'name' | 'userEmail' | 'avatarUrl'
  >[];
}): SelectOption<string>[] =>
  workspaceMembers.map((workspaceMember) => {
    const label = getWorkspaceMemberNameOrEmail(workspaceMember);

    return {
      value: workspaceMember.id,
      label,
      LeftComponent: (
        <Avatar
          shape="circle"
          size="md"
          name={label}
          src={workspaceMember.avatarUrl}
          colorSeed={workspaceMember.id}
        />
      ),
    };
  });
