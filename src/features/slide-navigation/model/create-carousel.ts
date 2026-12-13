import { createMemo, createSignal, type Accessor } from 'solid-js';
import { cycleIndex } from './cycle-index';

export type Carousel = {
  readonly index: Accessor<number>;
  readonly step: (delta: number) => void;
  readonly next: () => void;
  readonly prev: () => void;
};

export const createCarousel = (length: Accessor<number>): Carousel => {
  const [position, setPosition] = createSignal(0);
  const index = createMemo(() => cycleIndex(position(), 0, length()));
  const step = (delta: number) => setPosition(cycleIndex(index(), delta, length()));
  return { index, step, next: () => step(1), prev: () => step(-1) };
};
