import { styled } from '@linaria/react';
import { type ReactNode } from 'react';
import { isDefined } from 'enjaz-force-shared/utils';
import { OverflowingTextWithTooltip } from 'enjaz-force-ui/primitives/typography';
import { themeCssVariables } from 'enjaz-force-ui/theme';

import { TableCell } from '@/ui/layout/table/components/TableCell';

const StyledStartElement = styled.span`
  display: flex;
  flex-shrink: 0;
`;

type SettingsTableTextCellProps = {
  text?: string | null;
  startElement?: ReactNode;
  align?: 'left' | 'right';
};

export const SettingsTableTextCell = ({
  text,
  startElement,
  align,
}: SettingsTableTextCellProps) => (
  <TableCell
    align={align}
    gap={themeCssVariables.spacing[1]}
    overflow="hidden"
    whiteSpace="nowrap"
  >
    {isDefined(startElement) && (
      <StyledStartElement>{startElement}</StyledStartElement>
    )}
    <OverflowingTextWithTooltip text={text} />
  </TableCell>
);
