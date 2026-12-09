import { type McpUiHostContext } from '@modelcontextprotocol/ext-apps';
import { type FrontComponentExecutionContext } from 'enjaz-force-sdk/front-component';
import {
  type FrontComponentMcpAppBootConfig,
  type FrontComponentMcpAppSession,
} from 'enjaz-force-shared/application';
import { isDefined, normalizeLocale } from 'enjaz-force-shared/utils';

import { type FrontComponentMcpAppToolCallProgress } from '@/mcp-app/types/FrontComponentMcpAppToolCallProgress';
import { getFrontComponentMcpAppColorScheme } from '@/mcp-app/utils/getFrontComponentMcpAppColorScheme';

export const buildFrontComponentMcpAppExecutionContext = ({
  bootConfig,
  session,
  hostContext,
  toolCallProgress,
}: {
  bootConfig: Pick<FrontComponentMcpAppBootConfig, 'frontComponentId'>;
  session: Pick<FrontComponentMcpAppSession, 'userId'>;
  hostContext: McpUiHostContext | undefined;
  toolCallProgress: FrontComponentMcpAppToolCallProgress;
}): FrontComponentExecutionContext => ({
  frontComponentId: bootConfig.frontComponentId,
  userId: session.userId,
  recordId: null,
  selectedRecordIds: [],
  timelineActivityId: null,
  colorScheme: getFrontComponentMcpAppColorScheme(hostContext),
  locale: normalizeLocale(hostContext?.locale ?? null),
  toolCall: {
    ...toolCallProgress,
    toolCallId: isDefined(hostContext?.toolInfo?.id)
      ? String(hostContext.toolInfo.id)
      : '',
    toolName: hostContext?.toolInfo?.tool.name ?? '',
  },
});
