import { type ActorMetadata } from 'enjaz-force-shared/types';
import { isDefined } from 'enjaz-force-shared/utils';

// An application reading on its own sees the turns it ran as a member: they ran within its role
export const isAgentTurnOpenedByOtherMember = ({
  createdBy,
  workspaceMemberId,
  applicationId,
}: {
  createdBy: Pick<ActorMetadata, 'workspaceMemberId' | 'context'>;
  workspaceMemberId: string | undefined;
  applicationId?: string;
}): boolean => {
  if (!isDefined(createdBy.workspaceMemberId)) {
    return false;
  }

  const isOpenedByReadingApplication =
    !isDefined(workspaceMemberId) &&
    isDefined(applicationId) &&
    createdBy.context?.applicationId === applicationId;

  return (
    !isOpenedByReadingApplication &&
    createdBy.workspaceMemberId !== workspaceMemberId
  );
};
