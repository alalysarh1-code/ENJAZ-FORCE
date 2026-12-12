import { Field, ObjectType } from '@nestjs/graphql';

import { ViewFilterOperand } from 'enjaz-force-shared/types';

@ObjectType('PageLayoutFilterDefaultValue')
export class PageLayoutFilterDefaultValueDTO {
  @Field(() => ViewFilterOperand)
  operand: ViewFilterOperand;

  @Field()
  value: string;
}
