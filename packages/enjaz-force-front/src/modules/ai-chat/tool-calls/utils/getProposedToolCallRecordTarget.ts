import { type ProposedToolCall } from 'enjaz-force-shared/ai';

export const getProposedToolCallRecordTarget = (
  proposal: ProposedToolCall,
): { objectNameSingular?: string; recordId?: string } => ({
  objectNameSingular:
    'objectNameSingular' in proposal ? proposal.objectNameSingular : undefined,
  recordId: 'recordId' in proposal ? proposal.recordId : undefined,
});
