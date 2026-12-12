import { type AgentTrigger } from 'enjaz-force-shared/application';
import { useIcons } from 'enjaz-force-ui/icon/provider';
import { themeCssVariables } from 'enjaz-force-ui/theme';

import { getCoreAgentTriggerTypeLabelAndIcon } from '@/object-core/agents/utils/getCoreAgentTriggerTypeLabelAndIcon';
import { getTriggerIconColor } from '@/workflow/workflow-trigger/utils/getTriggerIconColor';

type CoreAgentTriggerTypeIconProps = {
  trigger: AgentTrigger;
};

export const CoreAgentTriggerTypeIcon = ({
  trigger,
}: CoreAgentTriggerTypeIconProps) => {
  const { getIcon } = useIcons();
  const Icon = getIcon(getCoreAgentTriggerTypeLabelAndIcon(trigger).icon);

  const color =
    trigger.type === 'APP_EVENT'
      ? themeCssVariables.color.purple9
      : getTriggerIconColor(trigger.type);

  return <Icon color={color} size={16} />;
};
