import { describe, expect, it } from 'vitest';
import { withBase } from './base-url';

describe('withBase', () => {
  it.each([
    ['/', 'fonts/a.woff2', '/fonts/a.woff2'],
    ['/', '/favicon.png', '/favicon.png'],
    ['/Slider/', 'fonts/a.woff2', '/Slider/fonts/a.woff2'],
    ['/Slider', '//favicon.png', '/Slider/favicon.png'],
  ])('joins base %s with %s', (base, path, expected) => {
    expect(withBase(path, base)).toBe(expected);
  });

  it('defaults to the Vite base', () => {
    expect(withBase('x.png')).toBe(`${import.meta.env.BASE_URL}x.png`);
  });
});
