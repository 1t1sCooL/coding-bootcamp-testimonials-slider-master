import { withBase } from './base-url';

export const FONT_FAMILY = 'Inter';

export const fontUrl = (base?: string): string => withBase('fonts/inter-latin.woff2', base);

export const fontFaceCss = (base?: string): string =>
  `@font-face{font-family:${FONT_FAMILY};src:url(${fontUrl(base)}) format("woff2");` +
  'font-weight:300 700;font-style:normal;font-display:optional;' +
  'unicode-range:U+0000-00FF,U+2013-2014,U+2018-201F,U+2026,U+2122}';
