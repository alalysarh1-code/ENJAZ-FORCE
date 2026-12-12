import { type RoutePayload } from 'enjaz-force-sdk/define';

export type SlackRouteBody = Pick<RoutePayload<unknown>, 'body'>;
