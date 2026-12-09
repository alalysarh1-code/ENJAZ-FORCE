import { type TagColor } from 'enjaz-force-ui/primitives/data-display';

export type CoreObjectRecentRun = {
  id: string;
  createdAt: string;
  statusLabel: string;
  statusColor: TagColor;
};
