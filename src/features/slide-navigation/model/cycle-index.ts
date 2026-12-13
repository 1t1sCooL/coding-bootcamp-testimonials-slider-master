export const cycleIndex = (index: number, step: number, length: number): number =>
  length > 0 ? (((index + step) % length) + length) % length : 0;
