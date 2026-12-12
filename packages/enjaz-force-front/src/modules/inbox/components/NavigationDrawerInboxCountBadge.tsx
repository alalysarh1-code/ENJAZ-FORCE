import { styled } from '@linaria/react';
import { Badge } from 'enjaz-force-ui/primitives/data-display';
import { themeCssVariables } from 'enjaz-force-ui/theme';

const StyledCount = styled.span`
  display: flex;
  padding-right: calc(${themeCssVariables.spacing[1]} - 1px);
`;

type NavigationDrawerInboxCountBadgeProps = {
  count: number;
};

export const NavigationDrawerInboxCountBadge = ({
  count,
}: NavigationDrawerInboxCountBadgeProps) => (
  <StyledCount>
    <Badge>{count}</Badge>
  </StyledCount>
);
