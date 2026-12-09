import {
  type ProposeToolCallToolResult,
  type ProposedToolCall,
} from 'enjaz-force-shared/ai';

export const buildRejectedToolCallOutput = ({
  proposal,
}: {
  proposal: ProposedToolCall;
}) => ({
  success: true,
  result: {
    status: 'rejected',
    proposal,
  } satisfies ProposeToolCallToolResult,
});
