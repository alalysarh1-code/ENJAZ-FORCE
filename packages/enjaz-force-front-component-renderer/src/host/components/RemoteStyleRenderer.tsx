import { useEffect, useRef } from 'react';
import { isDefined } from 'enjaz-force-shared/utils';

import { wrapCssInEnjazForceUiCascadeLayer } from '@/host/utils/wrapCssInEnjazForceUiCascadeLayer';

type RemoteStyleRendererProps = {
  cssText?: string;
  styleKey?: string;
};

// oxlint-disable-next-line enjaz-force/effect-components
export const RemoteStyleRenderer = ({
  cssText,
  styleKey,
}: RemoteStyleRendererProps) => {
  const styleRef = useRef<HTMLStyleElement | null>(null);

  useEffect(() => {
    const styleElement = document.createElement('style');
    styleElement.setAttribute('data-remote-style', styleKey ?? '');
    document.head.appendChild(styleElement);
    styleRef.current = styleElement;

    return () => {
      document.head.removeChild(styleElement);
      styleRef.current = null;
    };
  }, [styleKey]);

  useEffect(() => {
    if (isDefined(styleRef.current) && isDefined(cssText)) {
      styleRef.current.textContent = wrapCssInEnjazForceUiCascadeLayer(cssText);
    }
  }, [cssText]);

  return null;
};
