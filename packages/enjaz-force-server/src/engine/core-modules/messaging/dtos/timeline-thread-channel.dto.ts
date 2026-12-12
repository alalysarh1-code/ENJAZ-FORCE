import { Field, ObjectType } from '@nestjs/graphql';

import { type MessagingProviderConversationStyle } from 'enjaz-force-shared/application';
import { MessageChannelType } from 'enjaz-force-shared/types';

import { UUIDScalarType } from 'src/engine/api/graphql/workspace-schema-builder/graphql-types/scalars';

@ObjectType('TimelineThreadChannel')
export class TimelineThreadChannelDTO {
  @Field(() => MessageChannelType)
  type: MessageChannelType;

  @Field()
  provider: string;

  @Field(() => UUIDScalarType, { nullable: true })
  applicationId: string | null;

  @Field(() => String, { nullable: true })
  conversationStyle: MessagingProviderConversationStyle | null;
}
