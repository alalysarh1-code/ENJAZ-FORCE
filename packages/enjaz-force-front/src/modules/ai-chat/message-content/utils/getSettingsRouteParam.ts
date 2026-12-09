import { matchPath } from 'react-router-dom';
import { type SettingsPath } from 'enjaz-force-shared/types';
import { getSettingsPath } from 'enjaz-force-shared/utils';

export const getSettingsRouteParam = ({
  pathname,
  settingsPath,
  paramName,
}: {
  pathname: string;
  settingsPath: SettingsPath;
  paramName: string;
}): string | undefined =>
  matchPath(getSettingsPath(settingsPath), pathname)?.params[paramName];
