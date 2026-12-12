import { type ORMWorkspaceContext } from 'src/engine/enjaz-force-orm/storage/orm-workspace-context.storage';

export type ExecuteInWorkspaceContextOptions = {
  lite?: boolean;
  measureContextLoad?: (
    load: () => Promise<ORMWorkspaceContext>,
  ) => Promise<ORMWorkspaceContext>;
};
