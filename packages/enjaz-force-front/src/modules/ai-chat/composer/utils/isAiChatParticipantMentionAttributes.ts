import { StandardObjectNameSingular } from 'enjaz-force-shared/types';
import { type TipTapNode } from 'enjaz-force-shared/utils';

export const isAiChatParticipantMentionAttributes = (
  attributes: TipTapNode['attrs'],
): boolean =>
  attributes?.objectNameSingular ===
    StandardObjectNameSingular.WorkspaceMember &&
  attributes?.shouldAddAsParticipant === true;
