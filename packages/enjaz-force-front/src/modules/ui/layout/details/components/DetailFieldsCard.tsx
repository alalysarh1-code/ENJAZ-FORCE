import { styled } from '@linaria/react';
import { type ReactNode } from 'react';
import { Card } from 'enjaz-force-ui/primitives/surfaces';
import { themeCssVariables } from 'enjaz-force-ui/theme';

const StyledFieldsCard = styled(Card.Root)`
  display: flex;
  flex-direction: column;
  gap: ${themeCssVariables.spacing[1]};
  padding: ${themeCssVariables.spacing[2]};
`;

type DetailFieldsCardProps = {
  children: ReactNode;
};

export const DetailFieldsCard = ({ children }: DetailFieldsCardProps) => (
  <StyledFieldsCard backgroundColor={themeCssVariables.background.secondary}>
    {children}
  </StyledFieldsCard>
);
