import { type BaseWorkspaceEntity } from 'src/engine/enjaz-force-orm/base.workspace-entity';

export type LegacyWorkflowWorkspaceEntity = BaseWorkspaceEntity & {
  name: string | null;
  lastPublishedVersionId: string | null;
  coreWorkflowId: string | null;
};
