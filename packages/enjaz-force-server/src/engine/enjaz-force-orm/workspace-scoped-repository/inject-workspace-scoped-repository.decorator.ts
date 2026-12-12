import { Inject } from '@nestjs/common';

import { type EntityClassOrSchema } from 'src/engine/enjaz-force-orm/types/entity-class-or-schema.type';

import { getWorkspaceScopedRepositoryToken } from 'src/engine/enjaz-force-orm/workspace-scoped-repository/get-workspace-scoped-repository-token.util';

export const InjectWorkspaceScopedRepository = (
  entity: EntityClassOrSchema,
): ParameterDecorator => Inject(getWorkspaceScopedRepositoryToken(entity));
