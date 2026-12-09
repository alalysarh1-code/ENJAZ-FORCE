import { type InputJsonSchema } from 'enjaz-force-sdk/logic-function';

const SUGGESTED_REPLY_DESCRIPTION =
  'Optional. Shown as a button under the message. Tapping it sends this text to the ENJAZ FORCE bot as if the member typed it, and the bot answers it like any other question. The bot does not see this message when it answers, so make the reply self-contained, for example "Summarize recent activity on Acme" rather than "Summarize this". Teams removes the buttons once another message arrives in the chat.';

export const teamsPostMessageInputSchema: InputJsonSchema = {
  type: 'object',
  properties: {
    workspaceMemberId: {
      type: 'string',
      label: 'Workspace member',
      description:
        'The workspace member to notify. The bot sends a direct ("personal") Teams chat message to this member, branded as ENJAZ FORCE. The member must have added the ENJAZ FORCE bot to their personal Teams chat or messaged it at least once, otherwise there is no personal chat the bot can reach them in. Use this to notify the owner or assignee of a record from a workflow.',
    },
    messageText: {
      type: 'string',
      label: 'Message',
      multiline: true,
      description:
        'The message the member will read in Teams. Supports Markdown by default (bold, lists, links, fenced code).',
    },
    messageFormat: {
      type: 'string',
      label: 'Message format',
      enum: ['plain', 'markdown'],
      description:
        'Optional. `markdown` (default): render `messageText` as Markdown. `plain`: send the text as-is with no Markdown formatting.',
    },
    suggestedReply1: {
      type: 'string',
      label: 'Suggested reply 1',
      description: SUGGESTED_REPLY_DESCRIPTION,
    },
    suggestedReply2: {
      type: 'string',
      label: 'Suggested reply 2',
      description: SUGGESTED_REPLY_DESCRIPTION,
    },
    suggestedReply3: {
      type: 'string',
      label: 'Suggested reply 3',
      description: SUGGESTED_REPLY_DESCRIPTION,
    },
  },
  required: ['workspaceMemberId', 'messageText'],
  additionalProperties: false,
};
