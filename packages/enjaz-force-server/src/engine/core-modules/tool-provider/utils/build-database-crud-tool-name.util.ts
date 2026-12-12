import { type DatabaseCrudOperation } from 'enjaz-force-shared/ai';
import { camelToSnakeCase } from 'enjaz-force-shared/utils';

import { DATABASE_CRUD_TOOL_SPECS } from 'src/engine/core-modules/tool-provider/constants/database-crud-tool-specs.constant';

export const buildDatabaseCrudToolName = ({
  operation,
  nameSingular,
  namePlural,
}: {
  operation: DatabaseCrudOperation;
  nameSingular: string;
  namePlural: string;
}): string =>
  `${operation}_${camelToSnakeCase(
    DATABASE_CRUD_TOOL_SPECS[operation].isPlural ? namePlural : nameSingular,
  )}`;
