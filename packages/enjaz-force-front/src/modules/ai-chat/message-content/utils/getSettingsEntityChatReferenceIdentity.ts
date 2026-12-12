import { type ChatReferenceIdentity } from 'enjaz-force-shared/ai';
import { SettingsPath } from 'enjaz-force-shared/types';
import { isDefined } from 'enjaz-force-shared/utils';

import { getSettingsRouteParam } from '@/ai-chat/message-content/utils/getSettingsRouteParam';

export const getSettingsEntityChatReferenceIdentity = (
  pathname: string,
): ChatReferenceIdentity | null => {
  const roleId = getSettingsRouteParam({
    pathname,
    settingsPath: SettingsPath.RoleDetail,
    paramName: 'roleId',
  });

  if (isDefined(roleId)) {
    return { kind: 'role', roleId };
  }

  const applicationId = getSettingsRouteParam({
    pathname,
    settingsPath: SettingsPath.ApplicationDetail,
    paramName: 'applicationId',
  });

  if (isDefined(applicationId) && applicationId !== 'available') {
    return { kind: 'app', applicationId };
  }

  const skillId = getSettingsRouteParam({
    pathname,
    settingsPath: SettingsPath.AiSkillDetail,
    paramName: 'skillId',
  });

  return isDefined(skillId) ? { kind: 'skill', skillId } : null;
};
