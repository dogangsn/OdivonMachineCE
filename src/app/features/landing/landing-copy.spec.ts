import { LANDING_COPY, LANDING_LANGS, landingLangFor, landingLangFromLocale } from './landing-copy';

function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shape(v)]));
  }
  return typeof value;
}

describe('landing copy', () => {
  it('offers seven languages', () => {
    expect(LANDING_LANGS).toEqual(['tr', 'en', 'de', 'fr', 'es', 'it', 'ar']);
  });

  it('has the same structure and list lengths in every language', () => {
    const reference = shape(LANDING_COPY.tr);
    for (const lang of LANDING_LANGS) {
      expect(shape(LANDING_COPY[lang])).toEqual(reference);
    }
  });

  it('has no empty strings and keeps placeholders', () => {
    for (const lang of LANDING_LANGS) {
      const text = JSON.stringify(LANDING_COPY[lang]);
      expect(text).not.toContain('""');
      expect(LANDING_COPY[lang].pricing.save).toContain('{pct}');
      expect(LANDING_COPY[lang].pricing.monthlyEquivalent).toContain('{price}');
    }
  });

  it('maps browser locales and app languages to landing languages', () => {
    expect(landingLangFromLocale('de-AT')).toBe('de');
    expect(landingLangFromLocale('pt-BR')).toBeNull();
    expect(landingLangFor('nl')).toBe('en');
    expect(landingLangFor('ar')).toBe('ar');
  });
});
