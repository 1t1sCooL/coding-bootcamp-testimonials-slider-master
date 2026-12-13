import { onCleanup, onMount } from 'solid-js';
import { arrowKeyStep } from './arrow-key-step';

export const useArrowKeys = (onStep: (step: -1 | 1) => void): void => {
  onMount(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const step = arrowKeyStep(event);
      if (step === 0) return;
      event.preventDefault();
      onStep(step);
    };
    document.addEventListener('keydown', handleKeyDown);
    onCleanup(() => document.removeEventListener('keydown', handleKeyDown));
  });
};
