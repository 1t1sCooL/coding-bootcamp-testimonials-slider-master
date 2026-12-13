import type { Testimonial } from '../model/types';

export const PHOTO_SIZE = 540;

export const TestimonialPhoto = (props: { testimonial: Testimonial; priority?: boolean; class?: string }) => (
  <img
    class={props.class}
    src={props.testimonial.photo}
    alt={`Portrait of ${props.testimonial.name}`}
    width={PHOTO_SIZE}
    height={PHOTO_SIZE}
    decoding="async"
    fetchpriority={props.priority ? 'high' : 'low'}
  />
);
