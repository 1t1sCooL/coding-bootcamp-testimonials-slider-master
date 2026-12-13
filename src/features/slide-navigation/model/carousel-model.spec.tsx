import { render } from '@solidjs/testing-library';
import userEvent from '@testing-library/user-event';
import { createRoot, createSignal } from 'solid-js';
import { describe, expect, it, vi } from 'vitest';
import { createCarousel } from './create-carousel';
import { useArrowKeys } from './use-arrow-keys';

describe('createCarousel', () => {
  it('keeps the index in range when the number of slides shrinks', () => {
    createRoot((dispose) => {
      const [length, setLength] = createSignal(3);
      const carousel = createCarousel(length);
      carousel.prev();
      expect(carousel.index()).toBe(2);
      setLength(2);
      expect(carousel.index()).toBe(0);
      carousel.next();
      expect(carousel.index()).toBe(1);
      dispose();
    });
  });

  it('starts at the first slide and wraps in both directions', () => {
    createRoot((dispose) => {
      const carousel = createCarousel(() => 2);
      expect(carousel.index()).toBe(0);
      carousel.next();
      expect(carousel.index()).toBe(1);
      carousel.next();
      expect(carousel.index()).toBe(0);
      carousel.prev();
      expect(carousel.index()).toBe(1);
      carousel.step(-3);
      expect(carousel.index()).toBe(0);
      dispose();
    });
  });
});

describe('useArrowKeys', () => {
  const Probe = (props: { onStep: (step: -1 | 1) => void }) => {
    useArrowKeys((step) => props.onStep(step));
    return <input aria-label="field" />;
  };

  it('reports arrow steps from anywhere in the document and prevents scrolling', async () => {
    const onStep = vi.fn();
    render(() => <Probe onStep={onStep} />);
    const event = new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true });
    document.body.dispatchEvent(event);
    await userEvent.keyboard('{ArrowLeft}');
    expect(onStep.mock.calls).toEqual([[1], [-1]]);
    expect(event.defaultPrevented).toBe(true);
  });

  it('leaves other keys and editable fields alone', async () => {
    const onStep = vi.fn();
    const { getByRole } = render(() => <Probe onStep={onStep} />);
    await userEvent.keyboard('{ArrowUp}{Enter}');
    getByRole('textbox').focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(onStep).not.toHaveBeenCalled();
  });

  it('stops listening after unmount', () => {
    const onStep = vi.fn();
    const { unmount } = render(() => <Probe onStep={onStep} />);
    unmount();
    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    expect(onStep).not.toHaveBeenCalled();
  });
});
