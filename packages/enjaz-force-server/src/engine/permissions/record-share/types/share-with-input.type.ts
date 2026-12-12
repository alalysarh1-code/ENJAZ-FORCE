/* @license Enterprise */

import { type RecordShareAccessLevel } from 'enjaz-force-shared/types';

export type ShareWithInput = {
  workspaceMemberId?: string;
  roleId?: string;
  everyone?: boolean;
  accessLevel: RecordShareAccessLevel;
};
