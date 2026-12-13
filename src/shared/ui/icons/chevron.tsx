export type ChevronDirection = 'prev' | 'next';

const PATHS: Record<ChevronDirection, { width: number; d: string }> = {
  prev: { width: 12, d: 'M11 1L3 9l8 8' },
  next: { width: 13, d: 'M2 1l8 8-8 8' },
};

export const Chevron = (props: { direction: ChevronDirection; class?: string }) => {
  const shape = () => PATHS[props.direction];
  return (
    <svg
      class={props.class}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${shape().width} 18`}
      width={shape().width}
      height="18"
      aria-hidden="true"
    >
      <path fill="none" stroke="currentColor" stroke-width="3" d={shape().d} />
    </svg>
  );
};
