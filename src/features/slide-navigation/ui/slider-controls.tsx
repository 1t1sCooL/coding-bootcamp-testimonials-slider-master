import { Chevron } from '../../../shared/ui/icons';
import './slider-controls.css';

export type SliderControlsProps = {
  controls: string;
  onPrev: () => void;
  onNext: () => void;
  class?: string;
};

export const SliderControls = (props: SliderControlsProps) => (
  <div class={props.class ? `slider-controls ${props.class}` : 'slider-controls'}>
    <button
      type="button"
      class="slider-controls__button"
      aria-controls={props.controls}
      aria-label="Previous testimonial"
      onClick={() => props.onPrev()}
    >
      <Chevron direction="prev" class="slider-controls__icon" />
    </button>
    <button
      type="button"
      class="slider-controls__button"
      aria-controls={props.controls}
      aria-label="Next testimonial"
      onClick={() => props.onNext()}
    >
      <Chevron direction="next" class="slider-controls__icon" />
    </button>
  </div>
);
