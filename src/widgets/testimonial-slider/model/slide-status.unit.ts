import { describe, expect, it } from 'vitest';
import { slideLabel, slideStatus } from './slide-status';

describe('slide status', () => {
  it('labels a slide by its position', () => {
    expect(slideLabel(1, 2)).toBe('1 of 2');
  });

  it('announces the testimonial author with the position', () => {
    expect(slideStatus('John Tarkpor', 2, 2)).toBe('Testimonial 2 of 2: John Tarkpor');
  });
});
