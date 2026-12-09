import {
  type ExtendedUIMessagePart,
  isCompleteWorkspaceSetupToolPart,
} from 'enjaz-force-shared/ai';

export const isHiddenCompleteWorkspaceSetupToolPart = (
  part: ExtendedUIMessagePart,
): boolean =>
  isCompleteWorkspaceSetupToolPart(part) &&
  part.state !== 'output-error' &&
  part.state !== 'output-denied';
