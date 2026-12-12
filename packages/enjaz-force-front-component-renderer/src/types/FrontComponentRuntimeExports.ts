import {
  type CommandConfirmationModalResult,
  type FrontComponentExecutionContext,
} from 'enjaz-force-sdk/front-component';

export type FrontComponentRuntimeExports = {
  initializeHostCommunicationApi: () => Promise<void>;
  updateContext: (context: FrontComponentExecutionContext) => Promise<void>;
  onConfirmationModalResult: (
    result: CommandConfirmationModalResult,
  ) => Promise<void>;
};
