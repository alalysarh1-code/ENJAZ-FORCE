import { styled } from '@linaria/react';
import { Card } from 'enjaz-force-ui/primitives/surfaces';
import { themeCssVariables } from 'enjaz-force-ui/theme';

const StyledSkeletonCard = styled.div`
  height: 40px;
`;

export const SettingsListSkeletonCard = () => (
  <Card.Root
    backgroundColor={themeCssVariables.background.secondary}
    render={<StyledSkeletonCard />}
  />
);
