import { type ObjectRecordBaseEvent } from 'enjaz-force-shared/database-events';
import { type TimelineActivityTypeSnapshot } from 'enjaz-force-shared/timeline';
import { type ActorMetadata } from 'enjaz-force-shared/types';

export type TimelineActivityPayload = {
  happensAt: Date;
  properties: ObjectRecordBaseEvent['properties'];
  linkedObjectMetadataId?: string;
  linkedRecordId?: string;
  linkedRecordCachedName?: string;
  workspaceMemberId?: string;
  actor?: ActorMetadata;
  timelineActivityTypeId: string;
  timelineActivityTypeSnapshot: TimelineActivityTypeSnapshot;
  recordId: string;
  objectSingularName?: string;
};
