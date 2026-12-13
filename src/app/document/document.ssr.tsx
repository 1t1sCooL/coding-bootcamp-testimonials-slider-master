import { renderToString } from 'solid-js/web';
import { describe, expect, it } from 'vitest';
import App from '../app';
import { Document, PAGE_TITLE } from './document';

const renderDocument = () =>
  renderToString(() => (
    <Document assets={<link rel="stylesheet" href="/x.css" />} scripts={<script src="/x.js" />}>
      <App />
    </Document>
  ));

describe('Document (server render)', () => {
  it('renders the head with title, favicon, preloaded font and its @font-face', () => {
    const html = renderDocument();
    expect(html).toContain(`<title>${PAGE_TITLE}</title>`);
    expect(html).toContain(`href="${import.meta.env.BASE_URL}favicon-32x32.png"`);
    const preload = /<link rel="preload" href="([^"]+)" as="font"/.exec(html);
    expect(preload).not.toBeNull();
    expect(html).toContain(`src:url(${preload![1]}) format("woff2")`);
    expect(html).toContain('font-display:optional');
  });

  it('places the assets in head and scripts after the app root', () => {
    const html = renderDocument();
    expect(html.indexOf('/x.css')).toBeLessThan(html.indexOf('</head>'));
    expect(html.indexOf('<div id="app">')).toBeLessThan(html.indexOf('/x.js'));
  });

  it('prerenders the first testimonial as the visible slide with a high-priority photo', () => {
    const html = renderDocument();
    expect(html).toMatch(/class="slide slide--active"[^>]*aria-label="1 of 2"/);
    expect(html).toContain('Tanya Sinclair');
    expect(html).toContain('John Tarkpor');
    expect(html).toMatch(/<img[^>]*fetchpriority="high"/);
    expect(html).toContain('Testimonial 1 of 2: Tanya Sinclair');
  });

  it('renders the attribution footer outside of main', () => {
    const html = renderDocument();
    expect(html.indexOf('</main>')).toBeLessThan(html.indexOf('<footer'));
    expect(html).toContain('href="https://mmalabugin.ru/"');
  });
});
