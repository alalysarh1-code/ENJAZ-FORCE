import { ENJAZ_FORCE_STANDARD_APPLICATION_UNIVERSAL_IDENTIFIER } from 'enjaz-force-shared/application';
import { FileFolder } from 'enjaz-force-shared/types';

export const buildWorkspaceDataExportFolder = ({
  workspaceId,
  exportId,
  folder,
}: {
  workspaceId: string;
  exportId: string;
  folder: 'export' | 'parts';
}) => ({
  workspaceId,
  applicationUniversalIdentifier:
    ENJAZ_FORCE_STANDARD_APPLICATION_UNIVERSAL_IDENTIFIER,
  fileFolder: FileFolder.WorkspaceDataExport,
  folderPath: folder === 'parts' ? `${exportId}/parts` : exportId,
});
