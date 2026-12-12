import { type AskQuestionAnswer, type AskQuestionItem } from 'enjaz-force-shared/ai';

export type AdminAskQuestionsResult = {
  questions: AskQuestionItem[];
  status: string;
  answers?: AskQuestionAnswer[];
};
