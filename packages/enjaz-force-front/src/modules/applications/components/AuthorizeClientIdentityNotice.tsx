import { styled } from '@linaria/react';
import { Trans, useLingui } from '@lingui/react/macro';
import { InlineBanner } from 'enjaz-force-ui/components/feedback';
import { Tooltip } from 'enjaz-force-ui/primitives/surfaces';
import { Text } from 'enjaz-force-ui/primitives/typography';
import { IconAlertTriangle, IconCircleCheck } from 'enjaz-force-ui/icon';
import { themeCssVariables, useTheme } from 'enjaz-force-ui/theme';

const StyledVerifiedNotice = styled.div`
  align-items: center;
  display: flex;
  gap: ${themeCssVariables.spacing[1]};
  width: fit-content;
`;

const StyledVerifiedIcon = styled.span`
  color: ${themeCssVariables.color.green};
  display: flex;
`;

const StyledWarningContainer = styled.div`
  margin-top: ${themeCssVariables.spacing[4]};
`;

type AuthorizeClientIdentityNoticeProps = {
  appName: string;
  isVerified: boolean;
  isClaimingVerifiedClientName: boolean;
};

export const AuthorizeClientIdentityNotice = ({
  appName,
  isVerified,
  isClaimingVerifiedClientName,
}: AuthorizeClientIdentityNoticeProps) => {
  const theme = useTheme();
  const { t } = useLingui();

  if (isVerified) {
    return (
      <Tooltip
        side="bottom"
        content={t`Only continue if you started this connection from ${appName}.`}
      >
        <StyledVerifiedNotice>
          <StyledVerifiedIcon>
            <IconCircleCheck aria-hidden="true" size={theme.icon.size.sm} />
          </StyledVerifiedIcon>
          <Text size="sm" color="secondary">
            <Trans>Registered with ENJAZ FORCE as the official {appName}</Trans>
          </Text>
        </StyledVerifiedNotice>
      </Tooltip>
    );
  }

  if (!isClaimingVerifiedClientName) {
    return null;
  }

  return (
    <StyledWarningContainer>
      <InlineBanner
        status="warning"
        icon={<IconAlertTriangle aria-hidden="true" />}
      >
        <Trans>
          This app calls itself {appName}, but ENJAZ FORCE could not confirm it is.
          Only continue if you started this connection from {appName}.
        </Trans>
      </InlineBanner>
    </StyledWarningContainer>
  );
};
