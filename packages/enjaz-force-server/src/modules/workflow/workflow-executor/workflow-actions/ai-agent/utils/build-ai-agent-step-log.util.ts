import { type AgentRunSummary } from 'enjaz-force-shared/ai';
import { isDefined } from 'enjaz-force-shared/utils';
import { type WorkflowRunStepLog } from 'enjaz-force-shared/workflow';

export const buildAiAgentStepLog = ({
  summary,
  threadId,
}: {
  summary: AgentRunSummary;
  threadId: string | null;
}): WorkflowRunStepLog => ({
  details: {
    type: 'AI_AGENT',
    ...summary,
    ...(isDefined(threadId) ? { threadId } : {}),
  },
  entries: [],
  sizeBytes: 0,
});
