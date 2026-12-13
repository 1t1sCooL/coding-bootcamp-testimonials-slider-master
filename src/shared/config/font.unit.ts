import { describe, expect, it } from 'vitest';
import { fontFaceCss, fontUrl } from './font';

describe('font config', () => {
  it('resolves the font under the deploy base', () => {
    expect(fontUrl('/Slider/')).toBe('/Slider/fonts/inter-latin.woff2');
  });

  it('declares the same URL it preloads, with optional display and the full weight range', () => {
    const css = fontFaceCss('/Slider/');
    expect(css).toContain(`url(${fontUrl('/Slider/')})`);
    expect(css).toContain('font-display:optional');
    expect(css).toContain('font-weight:300 700');
  });
});
