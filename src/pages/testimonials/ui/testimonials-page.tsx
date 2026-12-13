import { SiteFooter } from '../../../widgets/site-footer';
import { TestimonialSlider } from '../../../widgets/testimonial-slider';
import './testimonials-page.css';

export const TestimonialsPage = () => (
  <div class="testimonials-page">
    <main class="testimonials-page__main">
      <h1 class="sr-only">Coding bootcamp testimonials</h1>
      <TestimonialSlider />
    </main>
    <SiteFooter />
  </div>
);
