import { type FrontComponentExecutionContext } from 'enjaz-force-sdk/front-component';

// enjaz-force-ui scopes its theme variables under these root classes, which ENJAZ FORCE's own page toggles
export const applyFrontComponentDocumentColorScheme = (
  colorScheme: FrontComponentExecutionContext['colorScheme'],
): void => {
  const rootElement = document.documentElement;

  rootElement.classList.toggle('dark', colorScheme === 'dark');
  rootElement.classList.toggle('light', colorScheme === 'light');
  rootElement.style.colorScheme = colorScheme;
};
