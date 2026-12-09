import {
  type AgentTriggerPromptDetails,
  agentTriggerPromptDetailsSchema,
  type ExtendedUIMessage,
} from 'enjaz-force-shared/ai';

export const getAiChatAgentTriggerPromptDetails = (
  message: Pick<ExtendedUIMessage, 'parts'>,
): AgentTriggerPromptDetails | undefined => {
  for (const part of message.parts) {
    if (part.type !== 'text') {
      continue;
    }

    const parsed = agentTriggerPromptDetailsSchema.safeParse(
      part.providerMetadata?.enjazForce?.agentTrigger,
    );

    if (parsed.success) {
      return parsed.data;
    }
  }

  return undefined;
};
