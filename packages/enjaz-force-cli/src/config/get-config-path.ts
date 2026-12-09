import { homedir } from 'node:os';
import { join } from 'node:path';

export const getConfigPath = () => join(homedir(), '.enjazForce', 'config.json');
