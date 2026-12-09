import { UserInputError } from 'src/engine/core-modules/graphql/utils/graphql-errors.util';
import { type EnjazForceOrmException } from 'src/engine/enjaz-force-orm/exceptions/enjaz-force-orm.exception';
import { isEnjazForceOrmUserInputError } from 'src/engine/enjaz-force-orm/utils/is-enjaz-force-orm-user-input-error.util';

export const enjazForceOrmGraphqlApiExceptionHandler = (
  error: EnjazForceOrmException,
) => {
  if (isEnjazForceOrmUserInputError(error)) {
    throw new UserInputError(error.message, {
      userFriendlyMessage: error.userFriendlyMessage,
    });
  }

  throw error;
};
