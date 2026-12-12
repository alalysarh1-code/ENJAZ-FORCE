import { type DatabaseCrudOperation } from 'enjaz-force-shared/ai';

export type ToolExecutionRef =
  | {
      kind: 'database_crud';
      objectNameSingular: string;
      operation: DatabaseCrudOperation;
    }
  | { kind: 'static'; toolId: string }
  | { kind: 'logic_function'; logicFunctionId: string }
  | { kind: 'mcp_server_tool'; mcpServerId: string; toolName: string };
