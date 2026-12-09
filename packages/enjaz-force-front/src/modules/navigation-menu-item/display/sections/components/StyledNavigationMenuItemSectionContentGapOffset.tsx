import { styled } from '@linaria/react';
import { themeCssVariables } from 'enjaz-force-ui/theme';

export const StyledNavigationMenuItemSectionContentGapOffset = styled.div`
  margin-top: calc(-1 * ${themeCssVariables.betweenSiblingsGap});
`;
