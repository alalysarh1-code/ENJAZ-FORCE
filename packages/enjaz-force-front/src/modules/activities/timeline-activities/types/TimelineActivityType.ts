import { type TimelineActivityTypeSnapshot } from 'enjaz-force-shared/timeline';

export type TimelineActivityType = TimelineActivityTypeSnapshot & {
  isActive?: boolean;
};
