import { describe, expect, it } from 'vitest';
import { arrowKeyStep, type KeyLike } from './arrow-key-step';

const key = (overrides: Partial<KeyLike>): KeyLike => ({
  key: 'ArrowRight',
  altKey: false,
  ctrlKey: false,
  metaKey: false,
  shiftKey: false,
  defaultPrevented: false,
  target: null,
  ...overrides,
});

const elementMatching = (matches: boolean) => ({ closest: () => (matches ? {} : null) }) as unknown as EventTarget;

describe('arrowKeyStep', () => {
  it.each([
    ['ArrowLeft', -1],
    ['ArrowRight', 1],
    ['ArrowUp', 0],
    ['Enter', 0],
  ])('%s → %i', (k, expected) => {
    expect(arrowKeyStep(key({ key: k }))).toBe(expected);
  });

  it.each(['altKey', 'ctrlKey', 'metaKey', 'shiftKey'] as const)('ignores arrows with %s', (modifier) => {
    expect(arrowKeyStep(key({ [modifier]: true }))).toBe(0);
  });

  it('ignores events already handled by someone else', () => {
    expect(arrowKeyStep(key({ defaultPrevented: true }))).toBe(0);
  });

  it('ignores typing inside editable fields', () => {
    expect(arrowKeyStep(key({ target: elementMatching(true) }))).toBe(0);
  });

  it('handles arrows on regular elements', () => {
    expect(arrowKeyStep(key({ target: elementMatching(false) }))).toBe(1);
  });
});
