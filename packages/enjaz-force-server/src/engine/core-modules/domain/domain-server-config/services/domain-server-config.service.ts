import { Injectable } from '@nestjs/common';

import { isNonEmptyString } from '@sniptt/guards';

import { buildUrlWithPathnameAndSearchParams } from 'src/engine/core-modules/domain/domain-server-config/utils/build-url-with-pathname-and-search-params.util';
import { getSubdomainAndCustomDomainFromHostname } from 'src/engine/core-modules/domain/domain-server-config/utils/get-subdomain-and-custom-domain-from-hostname.util';
import { isHostnameOrSubdomainOf } from 'src/engine/core-modules/domain/domain-server-config/utils/is-hostname-or-subdomain-of.util';
import { getHostnameFromUrlOrUndefined } from 'src/engine/core-modules/domain/domain-server-config/utils/public-function-domain.util';
import { EnjazForceConfigService } from 'src/engine/core-modules/enjaz-force-config/enjaz-force-config.service';

@Injectable()
export class DomainServerConfigService {
  constructor(private readonly enjazForceConfigService: EnjazForceConfigService) {}

  getFrontUrl() {
    return new URL(
      this.enjazForceConfigService.get('FRONTEND_URL') ??
        this.enjazForceConfigService.get('SERVER_URL'),
    );
  }

  getBaseUrl(): URL {
    const baseUrl = this.getFrontUrl();

    if (
      this.enjazForceConfigService.get('IS_MULTIWORKSPACE_ENABLED') &&
      this.enjazForceConfigService.get('DEFAULT_SUBDOMAIN')
    ) {
      baseUrl.hostname = `${this.enjazForceConfigService.get('DEFAULT_SUBDOMAIN')}.${baseUrl.hostname}`;
    }

    return baseUrl;
  }

  getPublicDomainUrl(): URL {
    return new URL(this.enjazForceConfigService.get('PUBLIC_DOMAIN_URL'));
  }

  getPublicBaseHostnameOrUndefined(): string | undefined {
    return getHostnameFromUrlOrUndefined(
      this.enjazForceConfigService.get('PUBLIC_DOMAIN_URL'),
    );
  }

  buildBaseUrl({
    pathname,
    searchParams,
    hash,
  }: {
    pathname?: string;
    searchParams?: Record<string, string | number>;
    hash?: string;
  }) {
    return buildUrlWithPathnameAndSearchParams({
      baseUrl: this.getBaseUrl(),
      pathname,
      searchParams,
      hash,
    });
  }

  isPublicDomainValidationEnforced(): boolean {
    return isNonEmptyString(this.enjazForceConfigService.get('CLOUDFLARE_API_KEY'));
  }

  isInstanceHostname(hostname: string): boolean {
    return isHostnameOrSubdomainOf({
      hostname,
      domains: [
        this.getFrontUrl().hostname,
        new URL(this.enjazForceConfigService.get('SERVER_URL')).hostname,
        this.getPublicBaseHostnameOrUndefined(),
      ],
    });
  }

  getSubdomainAndCustomDomainFromUrl = (url: string) =>
    getSubdomainAndCustomDomainFromHostname({
      hostname: new URL(url).hostname,
      frontDomain: this.getFrontUrl().hostname,
      publicBaseDomain: this.getPublicBaseHostnameOrUndefined(),
      defaultSubdomain: this.enjazForceConfigService.get('DEFAULT_SUBDOMAIN'),
    });
}
