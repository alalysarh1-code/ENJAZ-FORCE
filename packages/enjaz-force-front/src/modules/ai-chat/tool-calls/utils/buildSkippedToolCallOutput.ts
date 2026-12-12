import {
  type ProposeToolCallToolResult,
  type ProposedToolCall,
} from 'enjaz-force-shared/ai';

export const buildSkippedToolCallOutput = ({
  proposal,
}: {
  proposal: ProposedToolCall;
}) => ({
  success: true,
  result: {
    status: 'skipped',
    proposal,
  } satisfies ProposeToolCallToolResult,
});
