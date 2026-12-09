import { isDefined } from 'enjaz-force-shared/utils';
import { StepStatus, type WorkflowRunStepInfos } from 'enjaz-force-shared/workflow';

export const stepHasBeenStarted = (
  stepId: string,
  stepInfos: WorkflowRunStepInfos,
) => {
  return (
    isDefined(stepInfos[stepId]?.status) &&
    stepInfos[stepId].status !== StepStatus.NOT_STARTED
  );
};
