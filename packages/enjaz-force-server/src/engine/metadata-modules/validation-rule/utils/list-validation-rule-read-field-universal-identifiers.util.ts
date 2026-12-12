/* @license Enterprise */

import { type StoredExpressionTree } from 'enjaz-force-shared/types';
import {
  isDefined,
  listStoredExpressionTreeFieldNodes,
} from 'enjaz-force-shared/utils';

export const listValidationRuleReadFieldUniversalIdentifiers = ({
  tree,
}: {
  tree: StoredExpressionTree | null;
}): string[] =>
  listStoredExpressionTreeFieldNodes({ tree }).flatMap(
    ({ fieldUniversalIdentifier, relationFieldUniversalIdentifier }) =>
      [relationFieldUniversalIdentifier, fieldUniversalIdentifier].filter(
        isDefined,
      ),
  );
