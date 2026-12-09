import { type WorkspaceStoredComputedColumnPass } from 'src/engine/enjaz-force-orm/table-shape/types/workspace-table-shape.type';

export const getComputedColumnPassColumnNames = (
  computedColumnPasses: WorkspaceStoredComputedColumnPass[] = [],
): string[] =>
  computedColumnPasses.flatMap(({ computedColumnShapes }) =>
    computedColumnShapes.map(({ columnName }) => columnName),
  );
