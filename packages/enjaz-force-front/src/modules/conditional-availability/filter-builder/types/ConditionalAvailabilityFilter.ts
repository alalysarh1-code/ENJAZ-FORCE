import { type ConditionalAvailabilityFilterOperator } from '@/conditional-availability/filter-builder/types/ConditionalAvailabilityFilterOperator';
import { type ConditionalAvailabilityFilterVariable } from '@/conditional-availability/filter-builder/types/ConditionalAvailabilityFilterVariable';
import {
  type ExpressionFieldNode,
  type ExpressionLiteralNode,
} from 'enjaz-force-shared/expression';

export type ConditionalAvailabilityFilter = {
  type: 'filter';
  id: string;
  variable: ConditionalAvailabilityFilterVariable;
  field?: ExpressionFieldNode;
  operator: ConditionalAvailabilityFilterOperator;
  values: ExpressionLiteralNode['value'][];
};
