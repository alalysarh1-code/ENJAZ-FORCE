import IconEnjazForceStarFilledRaw from '@assets/icons/enjaz-force-star-filled.svg?react';
import { type IconComponentProps } from '@ui/icon/types/IconComponent';
import { useTheme } from '@ui/theme';

type IconEnjazForceStarFilledProps = Pick<IconComponentProps, 'size' | 'stroke'>;

export const IconEnjazForceStarFilled = (props: IconEnjazForceStarFilledProps) => {
  const theme = useTheme();
  const size = props.size ?? 24;
  const stroke = props.stroke ?? theme.icon.stroke.md;

  return (
    <IconEnjazForceStarFilledRaw height={size} width={size} strokeWidth={stroke} />
  );
};
