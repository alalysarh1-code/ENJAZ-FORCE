import { type GenericRecordToolName } from 'enjaz-force-shared/ai';
import { type z } from 'zod';

import { type GenericRecordToolCall } from 'src/engine/core-modules/tool-provider/types/generic-record-tool-call.type';

export type GenericRecordToolFactory = {
  name: GenericRecordToolName;
  description: string;
  inputSchema: z.ZodType;
  parseCall: (parameters: unknown) => Promise<GenericRecordToolCall>;
};
