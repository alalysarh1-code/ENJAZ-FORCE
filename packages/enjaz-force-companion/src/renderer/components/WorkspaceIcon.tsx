import { Avatar } from 'enjaz-force-ui/primitives/data-display';
import { getAvatarInitial } from 'enjaz-force-ui/utilities';
import { type Agenda } from '../../shared/types/Agenda';

export const WorkspaceIcon = ({
  workspace,
}: {
  workspace: Agenda['workspace'] | null;
}) => {
  const workspaceName = workspace?.name ?? 'ENJAZ FORCE';

  return (
    <span aria-hidden="true" className="workspace-avatar">
      <Avatar
        src={workspace?.logoUrl || './enjaz-force.svg'}
        name={workspaceName}
        colorSeed={getAvatarInitial(workspaceName)}
        size="lg"
        shape="square"
      />
    </span>
  );
};
