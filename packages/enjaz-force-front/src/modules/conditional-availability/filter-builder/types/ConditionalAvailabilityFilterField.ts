import { type ConditionalAvailabilityFilterVariable } from '@/conditional-availability/filter-builder/types/ConditionalAvailabilityFilterVariable';
import { type ExpressionFieldNode } from 'enjaz-force-shared/expression';
import { type FieldMetadataType } from 'enjaz-force-shared/types';
import { type IconComponent } from 'enjaz-force-ui/icon';
import { type SelectOption } from 'enjaz-force-ui/primitives/input';

export type ConditionalAvailabilityFilterField = {
  key: string;
  variable: ConditionalAvailabilityFilterVariable;
  field?: ExpressionFieldNode;
  fieldType?: FieldMetadataType;
  sectionLabel: string;
  label: string;
  Icon: IconComponent;
  options: SelectOption<string>[];
};
