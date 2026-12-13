import { render } from '@solidjs/testing-library';
import { describe, expect, it } from 'vitest';
import { testimonialFixture } from '../testing/fixture';
import { TestimonialAuthor } from './testimonial-author';
import { PHOTO_SIZE, TestimonialPhoto } from './testimonial-photo';
import { TestimonialQuote } from './testimonial-quote';

const ada = testimonialFixture();

describe('TestimonialPhoto', () => {
  it('renders a sized, described portrait', () => {
    const { getByRole } = render(() => <TestimonialPhoto testimonial={ada} class="photo" />);
    const img = getByRole('img', { name: 'Portrait of Ada Lovelace' });
    expect(img.getAttribute('src')).toBe('/ada.webp');
    expect(img.getAttribute('width')).toBe(String(PHOTO_SIZE));
    expect(img.getAttribute('height')).toBe(String(PHOTO_SIZE));
    expect(img.getAttribute('class')).toBe('photo');
    expect(img.getAttribute('decoding')).toBe('async');
  });

  it.each([
    [true, 'high'],
    [false, 'low'],
  ])('priority=%s sets fetchpriority=%s', (priority, expected) => {
    const { getByRole } = render(() => <TestimonialPhoto testimonial={ada} priority={priority} />);
    expect(getByRole('img').getAttribute('fetchpriority')).toBe(expected);
  });
});

describe('TestimonialQuote', () => {
  it('renders the quote inside a blockquote', () => {
    const { container } = render(() => <TestimonialQuote testimonial={ada} class="q" />);
    const quote = container.querySelector('blockquote')!;
    expect(quote.className).toBe('q');
    expect(quote.textContent).toBe('“ Great course. ”');
  });
});

describe('TestimonialAuthor', () => {
  it('renders name and role in a figcaption', () => {
    const { container } = render(() => (
      <figure>
        <TestimonialAuthor testimonial={ada} class="extra" />
      </figure>
    ));
    const caption = container.querySelector('figcaption')!;
    expect(caption.className).toBe('author extra');
    expect(caption.querySelector('cite')!.textContent).toBe('Ada Lovelace');
    expect(caption.querySelector('.author__role')!.textContent).toBe('Engineer');
    expect(caption.textContent).toBe('Ada Lovelace Engineer');
  });

  it('uses only the base class by default', () => {
    const { container } = render(() => <TestimonialAuthor testimonial={ada} />);
    expect(container.querySelector('figcaption')!.className).toBe('author');
  });
});
