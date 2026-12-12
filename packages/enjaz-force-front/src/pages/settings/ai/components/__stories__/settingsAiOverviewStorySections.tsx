import { SettingsCard } from '@/settings/components/SettingsCard';
import { SettingsPath } from 'enjaz-force-shared/types';
import { getSettingsPath } from 'enjaz-force-shared/utils';
import { Section } from 'enjaz-force-ui/components/layout';
import { IconSparkles } from 'enjaz-force-ui/icon';
import { SettingsAiSystemPromptsSection } from '~/pages/settings/ai/components/SettingsAiSystemPromptsSection';
import { SettingsAiWorkspaceInstructionsSection } from '~/pages/settings/ai/components/SettingsAiWorkspaceInstructionsSection';

export const settingsAiOverviewStorySections = {
  mcpSection: (
    <Section.Root>
      <Section.Header
        title="MCP Server"
        description="Connect AI assistants like Claude or Cursor to your workspace via the Model Context Protocol"
      />
      <SettingsCard
        Icon={<IconSparkles />}
        title="Set up MCP"
        to={getSettingsPath(SettingsPath.AI)}
      />
    </Section.Root>
  ),
  workspaceInstructionsSection: <SettingsAiWorkspaceInstructionsSection />,
  systemPromptSection: <SettingsAiSystemPromptsSection />,
};
