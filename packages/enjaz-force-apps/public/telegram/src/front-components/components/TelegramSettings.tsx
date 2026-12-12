import 'enjaz-force-ui/style.css';
import 'enjaz-force-ui/theme-dark.css';
import 'enjaz-force-ui/theme-light.css';

import styled from '@emotion/styled';
import { themeCssVariables } from 'enjaz-force-ui/theme';

import { TelegramConnectSection } from 'src/front-components/components/TelegramConnectSection';
import { TelegramUserLinksList } from 'src/front-components/components/TelegramUserLinksList';

const StyledContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${() => themeCssVariables.spacing[8]};
  width: 100%;
`;

export const TelegramSettings = () => (
  <StyledContainer>
    <TelegramConnectSection />
    <TelegramUserLinksList />
  </StyledContainer>
);
