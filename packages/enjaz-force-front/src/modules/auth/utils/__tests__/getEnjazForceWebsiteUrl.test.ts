import { getEnjazForceWebsiteUrl } from '@/auth/utils/getEnjazForceWebsiteUrl';

describe('getEnjazForceWebsiteUrl', () => {
  it.each([
    ['ar-SA', 'ar'],
    ['cs-CZ', 'cs'],
    ['de-DE', 'de'],
    ['es-ES', 'es'],
    ['fr-FR', 'fr'],
    ['it-IT', 'it'],
    ['ja-JP', 'ja'],
    ['ko-KR', 'ko'],
    ['pt-BR', 'pt'],
    ['pt-PT', 'pt'],
    ['ro-RO', 'ro'],
    ['ru-RU', 'ru'],
    ['tr-TR', 'tr'],
    ['zh-CN', 'zh'],
    ['zh-TW', 'zh'],
  ])('uses the localized ENJAZ FORCE website path for %s', (locale, language) => {
    expect(getEnjazForceWebsiteUrl(locale, 'privacy-policy')).toBe(
      `https://enjaz-force.com/${language}/privacy-policy`,
    );
  });

  it('uses the default ENJAZ FORCE website path for English', () => {
    expect(getEnjazForceWebsiteUrl('en', 'terms')).toBe('https://enjaz-force.com/terms');
  });

  it('uses English for the pseudo locale', () => {
    expect(getEnjazForceWebsiteUrl('pseudo-en', 'terms')).toBe(
      'https://enjaz-force.com/terms',
    );
  });
});
