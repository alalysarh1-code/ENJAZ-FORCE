import { type MediaSessionMediaType } from 'enjaz-force-front-component-renderer';
import { type IframeMediaPermission } from 'enjaz-force-shared/types';

export const getIframeMediaPermissionMediaTypes = (
  permission: Pick<IframeMediaPermission, 'microphone' | 'camera'>,
): MediaSessionMediaType[] => [
  ...(permission.microphone ? (['audio'] as const) : []),
  ...(permission.camera ? (['video'] as const) : []),
];
