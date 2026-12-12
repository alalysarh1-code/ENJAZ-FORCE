import { type LogLevel } from '@nestjs/common';

export type EnjazForceLogLevel = LogLevel | 'performance';

export enum LoggerDriverType {
  CONSOLE = 'CONSOLE',
}

export interface ConsoleDriverFactoryOptions {
  type: LoggerDriverType.CONSOLE;
  logLevels?: EnjazForceLogLevel[];
}

export type LoggerModuleOptions = ConsoleDriverFactoryOptions;
