import { Field, ObjectType } from '@nestjs/graphql';

import { WorkflowActionType } from 'enjaz-force-shared/workflow';

@ObjectType('GettingStartedWorkflowPreviewAction')
export class GettingStartedWorkflowPreviewActionDTO {
  @Field(() => WorkflowActionType)
  type: WorkflowActionType;

  @Field(() => String)
  title: string;
}
