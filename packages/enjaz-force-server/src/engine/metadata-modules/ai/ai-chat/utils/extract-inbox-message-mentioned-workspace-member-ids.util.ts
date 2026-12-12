import { extractRecordReferenceIds } from 'enjaz-force-shared/ai';
import { getMarkdownTextChatReferences } from 'enjaz-force-shared/markdown';

export const extractInboxMessageMentionedWorkspaceMemberIds = (
  text: string,
): string[] =>
  extractRecordReferenceIds({
    text: getMarkdownTextChatReferences(text)
      .map(({ fullMatch }) => fullMatch)
      .join('\n'),
    objectNameSingular: 'workspaceMember',
  });
