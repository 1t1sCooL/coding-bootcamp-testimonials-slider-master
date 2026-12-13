import type { Testimonial } from '../model/types';

export const testimonialFixture = (overrides: Partial<Testimonial> = {}): Testimonial => ({
  id: 'ada',
  quote: '“ Great course. ”',
  name: 'Ada Lovelace',
  role: 'Engineer',
  photo: '/ada.webp',
  ...overrides,
});
