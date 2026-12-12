import { type SidePanelPages } from 'enjaz-force-shared/types';

export type CoreAgentSidePanelPage =
  | SidePanelPages.AgentCoreTriggerType
  | SidePanelPages.AgentCoreTrigger
  | SidePanelPages.AgentCoreDataAccess
  | SidePanelPages.AgentCoreTools
  | SidePanelPages.AgentCoreTest;
