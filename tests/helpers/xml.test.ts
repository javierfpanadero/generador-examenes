import { describe, it, expect } from 'vitest';
import { normalizeXmlNumerics } from './xml';

describe('normalizeXmlNumerics', () => {
  it('normalizes element numeric text and attribute numeric values', () => {
    const input = '<root a="-25.0"><n>2.0</n><m>-3.50</m><t>text</t><mix>2 apples</mix></root>';
    const out = normalizeXmlNumerics(input);
    expect(out).toContain('a="-25"');
    expect(out).toContain('<n>2</n>');
    expect(out).toContain('<m>-3.5</m>');
    expect(out).toContain('<t>text</t>');
    expect(out).toContain('<mix>2 apples</mix>'); // unchanged because not pure numeric
  });
});
