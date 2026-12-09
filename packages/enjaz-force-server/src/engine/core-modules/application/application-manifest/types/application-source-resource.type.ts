import { type SourceFileManifest } from 'enjaz-force-shared/application';

export type ApplicationSourceResource = {
  kind: 'frontComponent' | 'logicFunction';
  universalIdentifier: string;
  sourcePath: string;
  inventoryPath: string;
  sourceFiles?: SourceFileManifest[];
  metadata: Record<string, unknown>;
};
