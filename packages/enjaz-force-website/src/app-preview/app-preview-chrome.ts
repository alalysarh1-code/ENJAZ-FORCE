import { THEME_COMMON } from 'enjaz-force-ui/theme';

// Product layout facts the mockup mirrors that aren't part of enjaz-force-ui's
// theme. The spacing base and nav-item height derive from enjaz-force-ui's spacing
// unit; the header height, drawer width and record-table row height are
// enjaz-force-front layout constants (AppHeaderHeight / NavigationDrawerConstraints
// / RecordTableRowHeight).
export const APP_PREVIEW_CHROME = {
  spacingBasePx: THEME_COMMON.spacingMultiplicator,
  appHeaderHeightPx: 48,
  navigationItemHeightPx: THEME_COMMON.spacingMultiplicator * 7,
  navigationDrawerWidthPx: 220,
  navigationDrawerPaddingPx: THEME_COMMON.spacingMultiplicator * 2,
  recordTableRowHeightPx: 32,
};
