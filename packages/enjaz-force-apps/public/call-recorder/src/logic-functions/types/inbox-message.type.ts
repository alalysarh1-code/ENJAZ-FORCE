import { type sendInboxMessage } from 'enjaz-force-sdk/logic-function';

export type InboxMessage = Omit<
  Parameters<typeof sendInboxMessage>[0],
  'workspaceMemberIds'
>;
