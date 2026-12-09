import {
  type ConditionalEvaluationMetadataName,
  type ConditionalEvaluationNode,
  validateConditionalEvaluationNode,
} from 'enjaz-force-shared/conditional-evaluation';

export const validatePageLayoutConditionalAvailability = ({
  metadataName,
  title,
  conditionalAvailability,
}: {
  metadataName: ConditionalEvaluationMetadataName;
  title: string;
  conditionalAvailability?: ConditionalEvaluationNode;
}): string[] => {
  const result = validateConditionalEvaluationNode({
    metadataName,
    node: conditionalAvailability,
  });

  return result.isValid
    ? []
    : [
        `${metadataName} "${title}" has an invalid visibility rule: ${result.errorMessage}`,
      ];
};
