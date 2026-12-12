import { styled } from '@linaria/react';
import { ListItemButton } from 'enjaz-force-ui/components/navigation';
import { IconPlus } from 'enjaz-force-ui/icon';
import { OverflowingTextWithTooltip } from 'enjaz-force-ui/primitives/typography';
import { themeCssVariables } from 'enjaz-force-ui/theme';

const StyledAddItemContainer = styled.div`
  padding: ${themeCssVariables.spacing[1]};
`;

type MultiItemFieldAddButtonProps = {
  label: string;
  onClick: () => void;
};

export const MultiItemFieldAddButton = ({
  label,
  onClick,
}: MultiItemFieldAddButtonProps) => (
  <StyledAddItemContainer>
    <ListItemButton onClick={onClick} startIcon={<IconPlus />}>
      <OverflowingTextWithTooltip text={label} />
    </ListItemButton>
  </StyledAddItemContainer>
);
