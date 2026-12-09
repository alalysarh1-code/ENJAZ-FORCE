import { Controller, Get, Req, Res, UseGuards } from '@nestjs/common';

import { type Request, type Response } from 'express';
import { ApiPath, AppPath } from 'enjaz-force-shared/types';

import { DomainServerConfigService } from 'src/engine/core-modules/domain/domain-server-config/services/domain-server-config.service';
import { EnjazForceConfigService } from 'src/engine/core-modules/enjaz-force-config/enjaz-force-config.service';
import { NoPermissionGuard } from 'src/engine/guards/no-permission.guard';
import { PublicEndpointGuard } from 'src/engine/guards/public-endpoint.guard';
import { cleanServerUrl } from 'src/utils/clean-server-url';
import { getRequestBaseUrl } from 'src/utils/get-request-base-url.util';

@Controller(ApiPath.OAuth)
export class OAuthAuthorizeController {
  constructor(
    private readonly enjazForceConfigService: EnjazForceConfigService,
    private readonly domainServerConfigService: DomainServerConfigService,
  ) {}

  // RFC 9207: the issuer is fixed here, where the client entered, so `iss` survives the consent page's workspace domain redirects
  @Get('authorize')
  @UseGuards(PublicEndpointGuard, NoPermissionGuard)
  redirectToConsentPage(@Req() request: Request, @Res() response: Response) {
    const issuer = getRequestBaseUrl(request);
    // The API-only SERVER_URL has no frontend /authorize route
    const consentPageBase = this.isApiHost(issuer)
      ? cleanServerUrl(this.domainServerConfigService.getBaseUrl().toString())
      : issuer;
    const consentPageUrl = new URL(`${consentPageBase}${AppPath.Authorize}`);
    const searchParams = new URL(request.originalUrl, issuer).searchParams;

    searchParams.set('iss', issuer);
    consentPageUrl.search = searchParams.toString();

    response.setHeader('Cache-Control', 'no-store');

    return response.redirect(302, consentPageUrl.toString());
  }

  private isApiHost(issuer: string): boolean {
    const serverUrl = this.enjazForceConfigService.get('SERVER_URL');

    return new URL(issuer).host === new URL(serverUrl).host;
  }
}
