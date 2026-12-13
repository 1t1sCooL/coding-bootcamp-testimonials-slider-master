import { render } from '@solidjs/testing-library';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SliderControls } from './slider-controls';

const setup = () => {
  const onPrev = vi.fn();
  const onNext = vi.fn();
  const utils = render(() => <SliderControls controls="slides" onPrev={onPrev} onNext={onNext} class="extra" />);
  return { ...utils, onPrev, onNext };
};

describe('SliderControls', () => {
  it('renders two labelled buttons that control the slides', () => {
    const { getAllByRole } = setup();
    const buttons = getAllByRole('button');
    expect(buttons.map((b) => b.getAttribute('aria-label'))).toEqual(['Previous testimonial', 'Next testimonial']);
    for (const button of buttons) {
      expect(button.getAttribute('type')).toBe('button');
      expect(button.getAttribute('aria-controls')).toBe('slides');
    }
  });

  it('merges the custom class', () => {
    const { container } = setup();
    expect(container.firstElementChild!.className).toBe('slider-controls extra');
  });

  it('calls the matching handler on click and keyboard activation', async () => {
    const { getByRole, onPrev, onNext } = setup();
    const user = userEvent.setup();
    await user.click(getByRole('button', { name: 'Previous testimonial' }));
    getByRole('button', { name: 'Next testimonial' }).focus();
    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    expect(onPrev).toHaveBeenCalledTimes(1);
    expect(onNext).toHaveBeenCalledTimes(2);
  });
});
