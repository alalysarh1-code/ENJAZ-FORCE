import { BaseWorkspaceEntity } from 'src/engine/enjaz-force-orm/base.workspace-entity';

export class ShortLinkWorkspaceEntity extends BaseWorkspaceEntity {
  authoredTemplateUrl: string;
  resolvedDestinationUrl: string;
  templateAndResolvedUrlHash: string;
}
