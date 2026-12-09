import { getCommunityStats } from '@/platform/community';
import {
  getRouteI18n,
  type LocaleRouteParams,
} from '@/platform/i18n/get-route-i18n';
import { resolveLocaleParam } from '@/platform/i18n/resolve-locale-param';
import {
  buildBreadcrumbListJsonLd,
  buildRouteMetadata,
  JsonLd,
} from '@/platform/seo';
import { Menu } from '@/sections/menu';
import { WhyEnjazForceEditorials } from '@/sections/why-enjaz-force-editorial';
import { WhyEnjazForceHero } from '@/sections/why-enjaz-force-hero';
import { WhyEnjazForceMarquee } from '@/sections/why-enjaz-force-marquee';
import { WhyEnjazForceSignoff } from '@/sections/why-enjaz-force-signoff';

export const generateMetadata = buildRouteMetadata('whyEnjazForce');

export default async function WhyEnjazForcePage({
  params,
}: {
  params: Promise<LocaleRouteParams>;
}) {
  const [, communityStats] = await Promise.all([
    getRouteI18n(params),
    getCommunityStats(),
  ]);
  const locale = resolveLocaleParam((await params).locale);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbListJsonLd(
          [
            { name: 'Home', path: '/' },
            { name: 'Why ENJAZ FORCE', path: '/why-enjaz-force' },
          ],
          locale,
        )}
      />
      <Menu communityStats={communityStats} scheme="dark" />
      <main>
        <WhyEnjazForceHero />
        <WhyEnjazForceEditorials />
        <WhyEnjazForceMarquee />
        <WhyEnjazForceSignoff />
      </main>
    </>
  );
}
