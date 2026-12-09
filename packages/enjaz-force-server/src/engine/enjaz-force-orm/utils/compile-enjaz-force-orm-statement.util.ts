import { toEnjazForceOrmException } from 'src/engine/enjaz-force-orm/utils/to-enjaz-force-orm-exception.util';
import {
  type CompiledStatement,
  type NamedParameters,
  compileNamedParameters,
} from 'src/engine/workspace-query-executor/utils/compile-named-parameters.util';

export const compileEnjazForceOrmStatement = ({
  sql,
  parameters,
}: {
  sql: string;
  parameters: NamedParameters;
}): CompiledStatement => {
  try {
    return compileNamedParameters(sql, parameters);
  } catch (error) {
    throw toEnjazForceOrmException(error);
  }
};
