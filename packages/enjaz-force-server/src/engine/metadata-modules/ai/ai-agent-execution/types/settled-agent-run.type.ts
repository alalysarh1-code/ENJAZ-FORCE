import { type RunAgentResult } from 'enjaz-force-shared/application';

export type SettledAgentRun = Pick<
  RunAgentResult,
  'status' | 'result' | 'error'
>;
