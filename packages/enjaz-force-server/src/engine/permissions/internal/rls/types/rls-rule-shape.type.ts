/* @license Enterprise */

import { type RowLevelPermissionPredicate } from 'enjaz-force-shared/types';

import { type RlsRule } from 'src/engine/permissions/internal/rls/utils/build-rls-record-filter.util';

export type RlsRuleShape = {
  rowLevelPermissionRule: RlsRule;
  splitPredicate: RowLevelPermissionPredicate | null;
};
