import { join } from 'node:path';

export const getClientSdkPackagePath = ({ appPath }: { appPath: string }) =>
  join(appPath, 'node_modules', 'enjaz-force-client-sdk');
