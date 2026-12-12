import { type McpUiHostContext } from '@modelcontextprotocol/ext-apps';
import { type FrontComponentExecutionContext } from 'enjaz-force-sdk/front-component';

export const getFrontComponentMcpAppColorScheme = (
  hostContext: Pick<McpUiHostContext, 'theme'> | undefined,
): FrontComponentExecutionContext['colorScheme'] =>
  hostContext?.theme === 'dark' ? 'dark' : 'light';
