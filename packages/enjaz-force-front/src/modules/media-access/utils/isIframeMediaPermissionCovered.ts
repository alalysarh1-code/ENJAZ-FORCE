import { type IframeMediaPermission } from 'enjaz-force-shared/types';
import { isDefined } from 'enjaz-force-shared/utils';

export const isIframeMediaPermissionCovered = ({
  permission,
  coveringPermission,
}: {
  permission: IframeMediaPermission;
  coveringPermission: IframeMediaPermission | null;
}): boolean =>
  isDefined(coveringPermission) &&
  coveringPermission.origin === permission.origin &&
  (!permission.microphone || coveringPermission.microphone) &&
  (!permission.camera || coveringPermission.camera);
