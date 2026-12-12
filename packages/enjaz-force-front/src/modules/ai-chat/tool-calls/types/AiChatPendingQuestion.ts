import { type AskQuestionItem } from 'enjaz-force-shared/ai';

export type AiChatPendingQuestion = {
  toolCallId: string;
  kind: 'question';
  question: AskQuestionItem;
};
