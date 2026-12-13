import type { Testimonial } from '../model/types';
import './testimonial-author.css';

export const TestimonialAuthor = (props: { testimonial: Testimonial; class?: string }) => (
  <figcaption class={props.class ? `author ${props.class}` : 'author'}>
    <cite class="author__name">{props.testimonial.name}</cite>{' '}
    <span class="author__role">{props.testimonial.role}</span>
  </figcaption>
);
