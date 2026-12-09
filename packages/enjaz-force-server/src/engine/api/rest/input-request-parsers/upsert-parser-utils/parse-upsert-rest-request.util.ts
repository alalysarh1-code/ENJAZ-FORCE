import { isDefined } from 'enjaz-force-shared/utils';

import { type AuthenticatedRequest } from 'src/engine/api/rest/types/authenticated-request.type';

export const parseUpsertRestRequest = (
  request: AuthenticatedRequest,
): boolean => {
  if (!isDefined(request.query.upsert)) {
    return false;
  }

  return request.query.upsert === 'true';
};
