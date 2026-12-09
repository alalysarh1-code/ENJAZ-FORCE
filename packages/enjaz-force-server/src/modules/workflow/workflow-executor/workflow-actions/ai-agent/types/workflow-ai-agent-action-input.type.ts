import { type z } from 'zod';
import { type workflowAiAgentActionSettingsSchema } from 'enjaz-force-shared/workflow';

export type WorkflowAiAgentActionInput = z.infer<
  typeof workflowAiAgentActionSettingsSchema
>['input'];
