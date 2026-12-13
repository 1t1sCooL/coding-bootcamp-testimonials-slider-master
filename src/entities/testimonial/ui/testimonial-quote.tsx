import type { Testimonial } from '../model/types';

export const TestimonialQuote = (props: { testimonial: Testimonial; class?: string }) => (
  <blockquote class={props.class}>
    <p>{props.testimonial.quote}</p>
  </blockquote>
);
