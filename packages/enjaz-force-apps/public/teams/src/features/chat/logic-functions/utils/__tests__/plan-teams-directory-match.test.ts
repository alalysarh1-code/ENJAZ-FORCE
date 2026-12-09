import { describe, expect, it } from 'vitest';

import { planTeamsDirectoryMatch } from 'src/features/chat/logic-functions/utils/plan-teams-directory-match';

const ADA = { id: 'aad-ada', displayName: 'Ada', mail: 'Ada@enjaz-force.com' };
const BOB = { id: 'aad-bob', displayName: 'Bob', mail: 'bob@enjaz-force.com' };
const GUEST = {
  id: 'aad-guest',
  displayName: 'Guest',
  mail: 'ada@enjaz-force.com',
  userPrincipalName: 'ada_enjaz-force.com#EXT#@partner.onmicrosoft.com',
};

describe('planTeamsDirectoryMatch', () => {
  it('splits directory users into candidates, already linked and unmatched', () => {
    expect(
      planTeamsDirectoryMatch({
        users: [ADA, BOB, GUEST, { id: 'aad-linked', mail: 'x@enjaz-force.com' }],
        workspaceMemberIdByEmail: new Map([['ada@enjaz-force.com', 'member-ada']]),
        linkedAadObjectIds: new Set(['aad-linked']),
      }),
    ).toEqual({
      candidates: [
        {
          teamsUserAadObjectId: 'aad-ada',
          workspaceMemberId: 'member-ada',
          displayName: 'Ada',
          email: 'Ada@enjaz-force.com',
        },
      ],
      alreadyLinkedCount: 1,
      unmatchedCount: 2,
    });
  });
});
