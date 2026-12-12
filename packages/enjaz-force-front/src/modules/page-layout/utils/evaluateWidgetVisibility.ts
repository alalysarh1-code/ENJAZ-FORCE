// TODO(@neo773): the text and json-logic branches serve widgets not converted yet; drop them one release after stored rules are converted to trees
import jsonLogic, {
  type AdditionalOperation,
  type RulesLogic,
} from 'json-logic-js';
import {
  type ConditionalEvaluationNode,
  evaluateConditionalEvaluationExpression,
  evaluateConditionalEvaluationNode,
} from 'enjaz-force-shared/conditional-evaluation';
import { type ExpressionFieldDescriptor } from 'enjaz-force-shared/types';
import { isDefined } from 'enjaz-force-shared/utils';

import { type WidgetVisibilityContext } from '@/page-layout/types/WidgetVisibilityContext';

type EvaluateWidgetVisibilityParams = {
  conditionalAvailabilityExpression: string | null | undefined;
  conditionalDisplay: RulesLogic<AdditionalOperation> | undefined;
  conditionalAvailability?: ConditionalEvaluationNode | null;
  context: WidgetVisibilityContext;
  fields?: ExpressionFieldDescriptor[];
};

export const evaluateWidgetVisibility = ({
  conditionalAvailabilityExpression,
  conditionalDisplay,
  conditionalAvailability,
  context,
  fields,
}: EvaluateWidgetVisibilityParams): boolean => {
  if (isDefined(conditionalAvailabilityExpression)) {
    return evaluateConditionalEvaluationExpression(
      conditionalAvailabilityExpression,
      context,
    );
  }

  if (!isDefined(conditionalDisplay)) {
    return evaluateConditionalEvaluationNode({
      node: conditionalAvailability,
      context,
      fields,
    });
  }

  const isVisible = jsonLogic.apply(conditionalDisplay, context) === true;

  return isVisible;
};
