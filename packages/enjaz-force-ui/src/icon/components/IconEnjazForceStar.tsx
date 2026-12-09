import IconEnjazForceStarRaw from '@assets/icons/enjaz-force-star.svg?react';
import { type IconComponentProps } from '@ui/icon/types/IconComponent';
import { useTheme } from '@ui/theme';

type IconEnjazForceStarProps = Pick<IconComponentProps, 'size' | 'stroke'>;

export const IconEnjazForceStar = (props: IconEnjazForceStarProps) => {
  const theme = useTheme();
  const size = props.size ?? 24;
  const stroke = props.stroke ?? theme.icon.stroke.md;

  return <IconEnjazForceStarRaw height={size} width={size} strokeWidth={stroke} />;
};
