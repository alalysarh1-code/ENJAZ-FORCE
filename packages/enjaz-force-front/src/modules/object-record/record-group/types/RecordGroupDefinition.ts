import { type ThemeColor } from 'enjaz-force-ui/theme';
export const enum RecordGroupDefinitionType {
  Value = 'value',
  NoValue = 'no-value',
}

export type RecordGroupDefinition = {
  id: string;
  type: RecordGroupDefinitionType;
  title: string;
  value: string | null;
  color: ThemeColor | 'transparent';
  description?: string | null;
  position: number;
  isVisible: boolean;
};
