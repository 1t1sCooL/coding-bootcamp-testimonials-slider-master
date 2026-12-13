import { render } from '@solidjs/testing-library';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { testimonialFixture } from '../../../entities/testimonial/testing/fixture';
import { TestimonialSlide } from './testimonial-slide';
import { TestimonialSlider } from './testimonial-slider';

const items = [
  testimonialFixture(),
  testimonialFixture({ id: 'grace', name: 'Grace Hopper', quote: '“ Second. ”', photo: '/grace.webp' }),
  testimonialFixture({ id: 'alan', name: 'Alan Turing', quote: '“ Third. ”', photo: '/alan.webp' }),
];

const activeSlide = (container: HTMLElement) => container.querySelector('.slide--active')!;

describe('TestimonialSlide', () => {
  it('is a labelled slide group with photo, quote and author', () => {
    const { getByRole } = render(() => <TestimonialSlide testimonial={items[0]} position={1} total={3} active />);
    const slide = getByRole('group', { name: '1 of 3' });
    expect(slide.tagName).toBe('FIGURE');
    expect(slide.getAttribute('aria-roledescription')).toBe('slide');
    expect(slide.querySelector('img')!.getAttribute('fetchpriority')).toBe('high');
    expect(slide.querySelector('blockquote')!.textContent).toBe('“ Great course. ”');
    expect(slide.querySelector('figcaption')!.textContent).toBe('Ada Lovelace Engineer');
    expect(slide.classList.contains('slide--active')).toBe(true);
    expect(slide.hasAttribute('inert')).toBe(false);
  });

  it('is inert and low priority when inactive and not first', () => {
    const { container } = render(() => <TestimonialSlide testimonial={items[1]} position={2} total={3} active={false} />);
    const slide = container.querySelector('figure')!;
    expect(slide.classList.contains('slide--active')).toBe(false);
    expect(slide.hasAttribute('inert')).toBe(true);
    expect(slide.querySelector('img')!.getAttribute('fetchpriority')).toBe('low');
  });
});

describe('TestimonialSlider', () => {
  it('renders every slide up front so photos are ready before switching', () => {
    const { container } = render(() => <TestimonialSlider testimonials={items} />);
    expect(container.querySelectorAll('figure.slide')).toHaveLength(3);
    expect(container.querySelectorAll('img')).toHaveLength(3);
    expect(activeSlide(container).getAttribute('aria-label')).toBe('1 of 3');
  });

  it('is a labelled carousel whose controls point at the slides container', () => {
    const { getByRole, container } = render(() => <TestimonialSlider testimonials={items} />);
    const carousel = getByRole('region', { name: 'Student testimonials' });
    expect(carousel.getAttribute('aria-roledescription')).toBe('carousel');
    const slidesId = container.querySelector('.slider__slides')!.id;
    expect(slidesId).toMatch(/^slides-/);
    expect(getByRole('button', { name: 'Next testimonial' }).getAttribute('aria-controls')).toBe(slidesId);
  });

  it('moves forward and back with wrap-around and keeps exactly one active slide', async () => {
    const user = userEvent.setup();
    const { getByRole, container } = render(() => <TestimonialSlider testimonials={items} />);
    const next = getByRole('button', { name: 'Next testimonial' });
    const prev = getByRole('button', { name: 'Previous testimonial' });

    await user.click(prev);
    expect(activeSlide(container).getAttribute('aria-label')).toBe('3 of 3');
    await user.click(next);
    await user.click(next);
    expect(activeSlide(container).getAttribute('aria-label')).toBe('2 of 3');
    expect(container.querySelectorAll('.slide--active')).toHaveLength(1);
    expect(container.querySelectorAll('figure[inert]')).toHaveLength(2);
  });

  it('announces the current testimonial in a polite live region', async () => {
    const user = userEvent.setup();
    const { getByRole, container } = render(() => <TestimonialSlider testimonials={items} />);
    const live = container.querySelector('[aria-live="polite"]')!;
    expect(live.textContent).toBe('Testimonial 1 of 3: Ada Lovelace');
    await user.click(getByRole('button', { name: 'Next testimonial' }));
    expect(live.textContent).toBe('Testimonial 2 of 3: Grace Hopper');
  });

  it('falls back to the challenge testimonials', () => {
    const { container } = render(() => <TestimonialSlider />);
    expect(activeSlide(container).querySelector('cite')!.textContent).toBe('Tanya Sinclair');
  });
});
