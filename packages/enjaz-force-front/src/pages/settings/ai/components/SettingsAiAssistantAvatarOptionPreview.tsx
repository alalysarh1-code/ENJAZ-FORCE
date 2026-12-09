import { type AiChatAssistantProfile } from 'enjaz-force-shared/ai';
import { AssistantAvatar } from 'enjaz-force-ui/components/assistant-avatar';
import { ColorSample } from 'enjaz-force-ui/primitives/data-display';

type SettingsAiAssistantAvatarOptionPreviewProps = {
  value: Pick<
    AiChatAssistantProfile,
    'avatarColor' | 'avatarShape' | 'avatarFace'
  >;
  isColorPreview: boolean;
};

export const SettingsAiAssistantAvatarOptionPreview = ({
  value,
  isColorPreview,
}: SettingsAiAssistantAvatarOptionPreviewProps) => {
  if (isColorPreview) {
    return <ColorSample colorName={value.avatarColor} variant="circle" />;
  }

  return (
    <AssistantAvatar
      shape={value.avatarShape}
      color={value.avatarColor}
      face={value.avatarFace}
      size={16}
    />
  );
};
