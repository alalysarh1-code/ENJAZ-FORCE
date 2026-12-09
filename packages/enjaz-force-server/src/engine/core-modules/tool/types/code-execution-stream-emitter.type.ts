import { type CodeExecutionData } from 'enjaz-force-shared/ai';

export type CodeExecutionStreamEmitter = (data: CodeExecutionData) => void;
