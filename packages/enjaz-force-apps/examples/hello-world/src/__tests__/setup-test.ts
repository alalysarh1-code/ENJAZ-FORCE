import { beforeAll } from 'vitest';

beforeAll(async () => {
  const apiUrl = process.env.ENJAZ_FORCE_API_URL!;
  const token = process.env.ENJAZ_FORCE_API_KEY!;

  if (!apiUrl || !token) {
    throw new Error(
      'ENJAZ_FORCE_API_URL and ENJAZ_FORCE_API_KEY must be set.\n' +
        'Or set them in vitest env config.',
    );
  }

  let response: Response;

  try {
    response = await fetch(`${apiUrl}/healthz`);
  } catch {
    throw new Error(
      `ENJAZ FORCE server is not reachable at ${apiUrl}. ` +
        'Make sure the server is running before executing integration tests.',
    );
  }

  if (!response.ok) {
    throw new Error(`Server at ${apiUrl} returned ${response.status}`);
  }

  process.env.ENJAZ_FORCE_APP_ACCESS_TOKEN ??= token;
});
