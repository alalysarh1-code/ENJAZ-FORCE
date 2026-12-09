import { isDefined } from 'enjaz-force-shared/utils';

import { type AgentChatAssistantReplyContext } from 'src/engine/metadata-modules/ai/ai-chat/types/agent-chat-assistant-reply-context.type';

export const buildAgentChatAssistantReplyProviderMetadata = (
  context: AgentChatAssistantReplyContext | undefined,
) => {
  if (!isDefined(context)) {
    return undefined;
  }

  return {
    enjazForce: {
      assistantReplyContext: {
        isAssistantMentioned: context.isAssistantMentioned,
        isDirectAssistantChat: context.isDirectAssistantChat,
      },
    },
  };
};
