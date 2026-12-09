import { type WorkflowClassifyQuestion } from 'enjaz-force-shared/workflow';

export type WorkflowClassifyActionInput = {
  state: string;
  questions: WorkflowClassifyQuestion[];
};
