import { type AgentResponseFieldType } from 'enjaz-force-shared/ai';

export type OutputSchemaField = {
  id: string;
  name: string;
  description?: string;
  type: AgentResponseFieldType | undefined;
};
