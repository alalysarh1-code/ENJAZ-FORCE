import { isNonEmptyString } from '@sniptt/guards';

import { getEnjazForceUiCascadeLayerName } from '@/host/utils/getEnjazForceUiCascadeLayerName';

export const getCssImportRuleInEnjazForceUiCascadeLayer = (
  cssRule: CSSImportRule,
): string => {
  const layerName = getEnjazForceUiCascadeLayerName(cssRule.layerName);
  const supportsClause = isNonEmptyString(cssRule.supportsText)
    ? ` supports(${cssRule.supportsText})`
    : '';
  const mediaClause = isNonEmptyString(cssRule.media.mediaText)
    ? ` ${cssRule.media.mediaText}`
    : '';

  return `@import url(${CSS.escape(cssRule.href)}) layer(${layerName})${supportsClause}${mediaClause};`;
};
