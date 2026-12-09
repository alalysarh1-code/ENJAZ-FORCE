import { styled } from '@linaria/react';

import { DURATION, EASING, semanticColor } from '@/tokens';

const ENJAZ_FORCE_MARK_PATH =
  'M7 8h11v4h-7v4h6v4h-6v4h7v4H7V8Zm13 0h11v4h-7v4h6v4h-6v8h-4V8Z';

const LogoSvg = styled.svg`
  rect,
  path {
    transition: fill ${DURATION.md} ${EASING.gentle};
  }
`;

export type EnjazForceLogoProps = {
  sizePx?: number;
};

export function EnjazForceLogo({ sizePx = 40 }: EnjazForceLogoProps) {
  return (
    <LogoSvg
      fill="none"
      height={sizePx}
      viewBox="0 0 40 40"
      width={sizePx}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect fill={semanticColor.ink} height={40} rx={4} width={40} />
      <path d={ENJAZ_FORCE_MARK_PATH} fill={semanticColor.surface} />
    </LogoSvg>
  );
}
