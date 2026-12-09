import { type AppEventTriggerManifestSettings } from 'enjaz-force-shared/application';
import { isPlainObject } from 'enjaz-force-shared/utils';
import { validate as uuidValidate } from 'uuid';

export const getAppEventTriggerSettingsErrors = ({
  settings,
  subject,
}: {
  settings: Pick<AppEventTriggerManifestSettings, 'eventUniversalIdentifier'>;
  subject: string;
}): string[] => {
  if (!isPlainObject(settings)) {
    return [`${subject} settings must be an object`];
  }

  if (!uuidValidate(settings.eventUniversalIdentifier)) {
    return [`${subject} eventUniversalIdentifier must be a valid UUID`];
  }

  return [];
};
