import { MessageParticipantRole } from 'enjaz-force-shared/types';

export const BLOCKLISTED_PARTICIPANT_ROLES = [
  MessageParticipantRole.FROM,
  MessageParticipantRole.TO,
] as const;
