import styled from '@emotion/styled';
import { Separator } from 'enjaz-force-ui/primitives/layout';
import { themeCssVariables } from 'enjaz-force-ui/theme';

const StyledSeparatorContainer = styled.div`
  padding-inline: ${() => themeCssVariables.spacing[4]};
`;

export const SettingsCardSeparator = () => (
  <StyledSeparatorContainer>
    <Separator />
  </StyledSeparatorContainer>
);
