import { useLingui } from '@lingui/react/macro';
import { IconX } from 'enjaz-force-ui/icon';
import { IconButton } from 'enjaz-force-ui/components/input';

import { useReturnFromExpandedAiChat } from '@/ai-chat/hooks/useReturnFromExpandedAiChat';

type AiChatCloseButtonProps = {
  destinationPath?: string;
};

export const AiChatCloseButton = ({
  destinationPath,
}: AiChatCloseButtonProps = {}) => {
  const { t } = useLingui();
  const returnFromExpandedAiChat = useReturnFromExpandedAiChat({
    reopenSidePanel: false,
    destinationPath,
  });

  return (
    <IconButton
      size="sm"
      variant="outline"
      onClick={returnFromExpandedAiChat}
      aria-label={t`Close`}
    >
      <IconX />
    </IconButton>
  );
};
