import { AppPath } from 'enjaz-force-shared/types';
import { getAppPath } from 'enjaz-force-shared/utils';

export const getCoreAgentLink = (agentId: string) =>
  getAppPath(AppPath.AgentShowPage, { agentId });
