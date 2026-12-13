export const slideLabel = (position: number, total: number): string => `${position} of ${total}`;

export const slideStatus = (name: string, position: number, total: number): string =>
  `Testimonial ${slideLabel(position, total)}: ${name}`;
