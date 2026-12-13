import { describe, expect, it } from 'vitest';
import { testimonials } from './testimonials';

describe('testimonials data', () => {
  it('keeps the design order: Tanya first, John second', () => {
    expect(testimonials.map((t) => t.name)).toEqual(['Tanya Sinclair', 'John Tarkpor']);
  });

  it('has unique ids', () => {
    expect(new Set(testimonials.map((t) => t.id)).size).toBe(testimonials.length);
  });

  it.each(testimonials.map((t) => [t.id, t] as const))('%s has a quoted text, role and a webp photo', (_id, t) => {
    expect(t.quote.startsWith('“\u00A0')).toBe(true);
    expect(t.quote.endsWith('\u00A0”')).toBe(true);
    expect(t.role.length).toBeGreaterThan(0);
    expect(t.photo).toMatch(/image-(tanya|john).*\.webp$/);
  });
});
