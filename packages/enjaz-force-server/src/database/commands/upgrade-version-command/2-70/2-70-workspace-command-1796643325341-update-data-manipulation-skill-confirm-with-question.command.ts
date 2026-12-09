import { Command } from 'nest-commander';
import { ENJAZ_FORCE_STANDARD_APPLICATION_UNIVERSAL_IDENTIFIER } from 'enjaz-force-shared/application';
import { isDefined } from 'enjaz-force-shared/utils';

import { ProvisionedWorkspaceCommandRunner } from 'src/database/commands/command-runners/provisioned-workspace.command-runner';
import { WorkspaceIteratorService } from 'src/database/commands/command-runners/workspace-iterator.service';
import { type RunOnWorkspaceArgs } from 'src/database/commands/command-runners/workspace.command-runner';
import { RegisteredWorkspaceCommand } from 'src/engine/core-modules/upgrade/decorators/registered-workspace-command.decorator';
import { type FlatSkill } from 'src/engine/metadata-modules/flat-skill/types/flat-skill.type';
import {
  SkillException,
  SkillExceptionCode,
} from 'src/engine/metadata-modules/skill/skill.exception';
import { WorkspaceCacheService } from 'src/engine/workspace-cache/services/workspace-cache.service';
import { STANDARD_SKILL } from 'src/engine/workspace-manager/enjaz-force-standard-application/constants/standard-skill.constant';
import { computeEnjazForceStandardApplicationAllFlatEntityMaps } from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/enjaz-force-standard-application-all-flat-entity-maps.constant';
import { WorkspaceMigrationBuilderException } from 'src/engine/workspace-manager/workspace-migration/exceptions/workspace-migration-builder-exception';
import { WorkspaceMigrationValidateBuildAndRunService } from 'src/engine/workspace-manager/workspace-migration/services/workspace-migration-validate-build-and-run-service';

const DATA_MANIPULATION_SKILL_UNIVERSAL_IDENTIFIER =
  STANDARD_SKILL['data-manipulation'].universalIdentifier;

@RegisteredWorkspaceCommand('2.70.0', 1796643325341)
@Command({
  name: 'upgrade:2-70:update-data-manipulation-skill-confirm-with-question',
  description:
    'Update the standard data-manipulation skill so the import mapping is confirmed through ask_question',
})
export class UpdateDataManipulationSkillConfirmWithQuestionCommand extends ProvisionedWorkspaceCommandRunner {
  private cachedStandardContent: string | undefined;

  constructor(
    protected readonly workspaceIteratorService: WorkspaceIteratorService,
    private readonly workspaceCacheService: WorkspaceCacheService,
    private readonly workspaceMigrationValidateBuildAndRunService: WorkspaceMigrationValidateBuildAndRunService,
  ) {
    super(workspaceIteratorService);
  }

  override async runOnWorkspace({
    workspaceId,
    options,
  }: RunOnWorkspaceArgs): Promise<void> {
    const { flatSkillMaps } = await this.workspaceCacheService.getOrRecompute(
      workspaceId,
      ['flatSkillMaps'],
    );

    const existingSkill =
      flatSkillMaps.byUniversalIdentifier[
        DATA_MANIPULATION_SKILL_UNIVERSAL_IDENTIFIER
      ];

    if (!isDefined(existingSkill)) {
      return;
    }

    const standardContent = this.getStandardContentOrThrow(existingSkill);

    if (existingSkill.content === standardContent) {
      return;
    }

    this.logger.log(
      `${options.dryRun ? '[DRY RUN] ' : ''}Workspace ${workspaceId}: updating the data-manipulation skill content`,
    );

    if (options.dryRun) {
      return;
    }

    const result =
      await this.workspaceMigrationValidateBuildAndRunService.validateBuildAndRunLegacyWorkspaceMigration(
        {
          shouldDeferActions: false,
          workspaceId,
          isSystemBuild: true,
          applicationUniversalIdentifier:
            ENJAZ_FORCE_STANDARD_APPLICATION_UNIVERSAL_IDENTIFIER,
          allFlatEntityOperationByMetadataName: {
            skill: {
              flatEntityToCreate: [],
              flatEntityToDelete: [],
              flatEntityToUpdate: [
                { ...existingSkill, content: standardContent },
              ],
            },
          },
        },
      );

    if (result.status === 'fail') {
      throw new WorkspaceMigrationBuilderException(
        result,
        `Failed to update the data-manipulation skill for workspace ${workspaceId}`,
      );
    }
  }

  private getStandardContentOrThrow(
    existingSkill: Pick<FlatSkill, 'workspaceId' | 'applicationId'>,
  ): string {
    if (isDefined(this.cachedStandardContent)) {
      return this.cachedStandardContent;
    }

    const standardContent = computeEnjazForceStandardApplicationAllFlatEntityMaps({
      now: new Date().toISOString(),
      workspaceId: existingSkill.workspaceId,
      enjazForceStandardApplicationId: existingSkill.applicationId,
    }).allFlatEntityMaps.flatSkillMaps.byUniversalIdentifier[
      DATA_MANIPULATION_SKILL_UNIVERSAL_IDENTIFIER
    ]?.content;

    if (!isDefined(standardContent)) {
      throw new SkillException(
        'The data-manipulation skill is missing from the standard application definition',
        SkillExceptionCode.SKILL_NOT_FOUND,
      );
    }

    this.cachedStandardContent = standardContent;

    return standardContent;
  }
}
