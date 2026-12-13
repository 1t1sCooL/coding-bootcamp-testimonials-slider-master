import type { DocumentComponentProps } from '@solidjs/start/server';
import { fontFaceCss, fontUrl, withBase } from '../../shared/config';

export const PAGE_TITLE = 'Frontend Mentor | Coding Bootcamp Testimonials Slider';
export const PAGE_DESCRIPTION =
  'Coding bootcamp testimonials slider built with SolidStart: prerendered, keyboard and screen-reader friendly.';

export const Document = (props: DocumentComponentProps) => (
  <html lang="en">
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="description" content={PAGE_DESCRIPTION} />
      <meta name="theme-color" content="#ffffff" />
      <title>{PAGE_TITLE}</title>
      <link rel="icon" type="image/png" sizes="32x32" href={withBase('favicon-32x32.png')} />
      <link rel="preload" href={fontUrl()} as="font" type="font/woff2" crossorigin="anonymous" />
      <style>{fontFaceCss()}</style>
      {props.assets}
    </head>
    <body>
      <div id="app">{props.children}</div>
      {props.scripts}
    </body>
  </html>
);
