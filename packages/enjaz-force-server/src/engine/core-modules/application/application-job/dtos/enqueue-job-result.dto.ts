import { Field, ObjectType } from '@nestjs/graphql';

import { type EnqueueJobResult } from 'enjaz-force-shared/application';

@ObjectType('EnqueueJobResult')
export class EnqueueJobResultDTO implements EnqueueJobResult {
  @Field()
  enqueued: boolean;

  @Field()
  logicFunctionUniversalIdentifier: string;

  @Field()
  jobId: string;
}
