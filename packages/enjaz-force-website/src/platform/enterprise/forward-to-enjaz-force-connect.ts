import { getCloudflareContext } from '@opennextjs/cloudflare';
import { isDefined } from 'enjaz-force-shared/utils';

type EnjazForceConnectBinding = {
  fetch: (request: Request) => Promise<Response>;
};

const isEnjazForceConnectBinding = (
  value: unknown,
): value is EnjazForceConnectBinding =>
  isDefined(value) &&
  typeof value === 'object' &&
  'fetch' in value &&
  typeof value.fetch === 'function';

export const forwardToEnjazForceConnect = async (
  request: Request,
): Promise<Response | null> => {
  if (process.env.ENJAZ_FORCE_CONNECT_FORWARDING_ENABLED !== 'true') {
    return null;
  }

  let binding: unknown;

  try {
    const { env } = await getCloudflareContext({ async: true });

    binding = 'ENJAZ_FORCE_CONNECT' in env ? env.ENJAZ_FORCE_CONNECT : undefined;
  } catch (error) {
    console.error(
      '[enterprise] Cloudflare context is unavailable; answering locally',
      error,
    );

    return null;
  }

  if (!isEnjazForceConnectBinding(binding)) {
    console.error(
      '[enterprise] ENJAZ_FORCE_CONNECT_FORWARDING_ENABLED is set but the ENJAZ_FORCE_CONNECT binding is missing; answering locally',
    );

    return null;
  }

  const connectUrl = new URL(request.url);

  connectUrl.pathname = connectUrl.pathname.replace(
    /^\/api\/enterprise\//,
    '/v1/enterprise/',
  );

  return binding.fetch(new Request(connectUrl, request));
};
