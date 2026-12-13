import {
  TestimonialAuthor,
  TestimonialPhoto,
  TestimonialQuote,
  type Testimonial,
} from '../../../entities/testimonial';
import { slideLabel } from '../model/slide-status';

export type TestimonialSlideProps = {
  testimonial: Testimonial;
  position: number;
  total: number;
  active: boolean;
};

export const TestimonialSlide = (props: TestimonialSlideProps) => (
  <figure
    class="slide"
    classList={{ 'slide--active': props.active }}
    role="group"
    aria-roledescription="slide"
    aria-label={slideLabel(props.position, props.total)}
    inert={!props.active}
  >
    <TestimonialPhoto testimonial={props.testimonial} priority={props.position === 1} class="slide__photo" />
    <TestimonialQuote testimonial={props.testimonial} class="slide__quote" />
    <TestimonialAuthor testimonial={props.testimonial} class="slide__author" />
  </figure>
);
