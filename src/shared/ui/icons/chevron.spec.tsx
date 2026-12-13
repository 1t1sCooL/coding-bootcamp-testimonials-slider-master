import { render } from '@solidjs/testing-library';
import { describe, expect, it } from 'vitest';
import { Chevron } from './chevron';

describe('Chevron', () => {
  it.each([
    ['prev', '0 0 12 18', 'M11 1L3 9l8 8'],
    ['next', '0 0 13 18', 'M2 1l8 8-8 8'],
  ] as const)('draws the %s arrow from the design asset', (direction, viewBox, d) => {
    const { container } = render(() => <Chevron direction={direction} />);
    const svg = container.querySelector('svg')!;
    expect(svg.getAttribute('viewBox')).toBe(viewBox);
    expect(svg.querySelector('path')!.getAttribute('d')).toBe(d);
  });

  it('is decorative and follows the text color', () => {
    const { container } = render(() => <Chevron direction="next" class="icon" />);
    const svg = container.querySelector('svg')!;
    expect(svg.getAttribute('aria-hidden')).toBe('true');
    expect(svg.getAttribute('class')).toBe('icon');
    expect(svg.querySelector('path')!.getAttribute('stroke')).toBe('currentColor');
  });
});
