import styled from '@emotion/styled';
import { themeCssVariables } from 'enjaz-force-ui/theme';

export const StyledSettingsSectionStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${() => themeCssVariables.spacing[4]};
`;
