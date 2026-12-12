import { type CommandConfirmationModalResult } from 'enjaz-force-sdk/front-component';

export type CommandConfirmationModalPromiseCallbacks = {
  resolve: (result: CommandConfirmationModalResult) => void;
  reject: (error: Error) => void;
};
