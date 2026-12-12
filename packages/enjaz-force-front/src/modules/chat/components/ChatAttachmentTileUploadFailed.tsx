import { styled } from '@linaria/react';
import { useLingui } from '@lingui/react/macro';
import { isDefined } from 'enjaz-force-shared/utils';
import { LightIconButton } from 'enjaz-force-ui/components/input';
import { IconRefresh } from 'enjaz-force-ui/icon';
import { ButtonGroup } from 'enjaz-force-ui/primitives/input';
import { themeCssVariables } from 'enjaz-force-ui/theme';

const StyledUploadFailed = styled.div`
  align-items: center;
  color: ${themeCssVariables.font.color.danger};
  display: flex;
  flex-direction: column;
  font-size: ${themeCssVariables.font.size.xs};
  gap: ${themeCssVariables.spacing[1]};
  inset: 0;
  justify-content: center;
  position: absolute;
`;

type ChatAttachmentTileUploadFailedProps = {
  fileName: string;
  onRetry?: () => void;
};

export const ChatAttachmentTileUploadFailed = ({
  fileName,
  onRetry,
}: ChatAttachmentTileUploadFailedProps) => {
  const { t } = useLingui();

  return (
    <StyledUploadFailed>
      {isDefined(onRetry) && (
        <ButtonGroup aria-label={fileName} framed attached={false}>
          <LightIconButton
            size="xs"
            aria-label={t`Retry uploading ${fileName}`}
            onClick={onRetry}
          >
            <IconRefresh />
          </LightIconButton>
        </ButtonGroup>
      )}
      <span>{t`Upload failed`}</span>
    </StyledUploadFailed>
  );
};
