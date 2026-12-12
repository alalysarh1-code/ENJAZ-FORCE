import { type CallRecorderStyle } from 'src/logic-functions/types/call-recorder-style.type';

export const CALL_RECORDER_STYLE_OPTIONS: {
  label: string;
  value: CallRecorderStyle;
}[] = [
  { label: 'ENJAZ FORCE', value: 'ENJAZ_FORCE' },
  { label: 'Workspace', value: 'WORKSPACE' },
  { label: 'Minimal', value: 'MINIMAL' },
  { label: 'None', value: 'NONE' },
];
