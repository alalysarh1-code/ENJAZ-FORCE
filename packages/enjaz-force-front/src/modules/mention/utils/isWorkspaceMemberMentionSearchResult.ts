import { StandardObjectNameSingular } from 'enjaz-force-shared/types';

import type { MentionSearchResult } from '@/mention/types/MentionSearchResult';

export const isWorkspaceMemberMentionSearchResult = ({
  objectNameSingular,
}: Pick<MentionSearchResult, 'objectNameSingular'>) =>
  objectNameSingular === StandardObjectNameSingular.WorkspaceMember;
