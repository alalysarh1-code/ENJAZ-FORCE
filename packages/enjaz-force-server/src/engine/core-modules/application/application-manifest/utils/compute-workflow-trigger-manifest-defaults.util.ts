import { type WorkflowTriggerManifest } from 'enjaz-force-shared/application';
import { getOutputSchemaFromValue } from 'enjaz-force-shared/logic-function';
import {
  WORKFLOW_TRIGGER_DEFAULT_NAMES,
  buildAppEventTriggerOutputSchema,
} from 'enjaz-force-shared/workflow';
import { isDefined } from 'enjaz-force-shared/utils';

import { type WorkflowManifestEventReference } from 'src/engine/core-modules/application/application-manifest/types/workflow-manifest-references.type';

import { assertNever } from 'src/utils/assert';

export const computeWorkflowTriggerManifestDefaults = ({
  trigger,
  appEvent,
}: {
  trigger: WorkflowTriggerManifest;
  appEvent?: WorkflowManifestEventReference;
}): { name: string; outputSchema: Record<string, unknown> } => {
  switch (trigger.type) {
    case 'MANUAL':
      // Not the builder's 'Launch manually', which would rename the manual trigger of every synced app
      return { name: 'Manual trigger', outputSchema: {} };
    case 'CRON':
      return { name: WORKFLOW_TRIGGER_DEFAULT_NAMES.CRON, outputSchema: {} };
    case 'DATABASE_EVENT':
      return {
        name: WORKFLOW_TRIGGER_DEFAULT_NAMES.DATABASE_EVENT[
          trigger.settings.action
        ],
        outputSchema: {},
      };
    case 'WEBHOOK':
      return {
        name: WORKFLOW_TRIGGER_DEFAULT_NAMES.WEBHOOK,
        outputSchema:
          trigger.settings.httpMethod === 'POST'
            ? getOutputSchemaFromValue(trigger.settings.expectedBody)
            : {},
      };
    case 'APP_EVENT':
      if (!isDefined(appEvent)) {
        return {
          name: WORKFLOW_TRIGGER_DEFAULT_NAMES.APP_EVENT,
          outputSchema: {},
        };
      }

      return {
        name: appEvent.label,
        outputSchema: buildAppEventTriggerOutputSchema({
          name: appEvent.name,
          schema: appEvent.schema ?? {},
        }),
      };
    default:
      return assertNever(trigger);
  }
};
