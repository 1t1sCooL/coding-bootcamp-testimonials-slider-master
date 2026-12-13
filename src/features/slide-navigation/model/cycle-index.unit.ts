import { describe, expect, it } from 'vitest';
import { cycleIndex } from './cycle-index';

describe('cycleIndex', () => {
  it.each([
    [0, 1, 2, 1],
    [1, 1, 2, 0],
    [0, -1, 2, 1],
    [1, -1, 2, 0],
    [2, 5, 3, 1],
    [0, -7, 3, 2],
  ])('cycleIndex(%i, %i, %i) = %i', (index, step, length, expected) => {
    expect(cycleIndex(index, step, length)).toBe(expected);
  });

  it('stays at 0 for an empty list', () => {
    expect(cycleIndex(0, 1, 0)).toBe(0);
  });
});
