import { type AiChatAssistantProfile } from 'enjaz-force-shared/ai';
import { fastDeepEqual } from 'enjaz-force-shared/utils';

export const getSettingsAiAssistantPreset = ({
  value,
  presets,
}: {
  value: AiChatAssistantProfile;
  presets: readonly AiChatAssistantProfile[];
}) => presets.find((preset) => fastDeepEqual(preset, value));
