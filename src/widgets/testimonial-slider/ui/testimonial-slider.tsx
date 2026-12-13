import { createUniqueId, For } from 'solid-js';
import { testimonials as defaultTestimonials, type Testimonial } from '../../../entities/testimonial';
import { createCarousel, SliderControls, useArrowKeys } from '../../../features/slide-navigation';
import { slideStatus } from '../model/slide-status';
import { TestimonialSlide } from './testimonial-slide';
import './testimonial-slider.css';

export const TestimonialSlider = (props: { testimonials?: readonly Testimonial[] }) => {
  const items = () => props.testimonials ?? defaultTestimonials;
  const carousel = createCarousel(() => items().length);
  const slidesId = `slides-${createUniqueId()}`;
  const status = () => slideStatus(items()[carousel.index()].name, carousel.index() + 1, items().length);

  useArrowKeys(carousel.step);

  return (
    <section class="slider" aria-roledescription="carousel" aria-label="Student testimonials">
      <div class="slider__slides" id={slidesId}>
        <For each={items()}>
          {(testimonial, i) => (
            <TestimonialSlide
              testimonial={testimonial}
              position={i() + 1}
              total={items().length}
              active={i() === carousel.index()}
            />
          )}
        </For>
      </div>
      <SliderControls class="slider__controls" controls={slidesId} onPrev={carousel.prev} onNext={carousel.next} />
      <p class="sr-only" aria-live="polite" aria-atomic="true">
        {status()}
      </p>
    </section>
  );
};
