import johnPhoto from '../../../shared/assets/images/image-john.webp';
import tanyaPhoto from '../../../shared/assets/images/image-tanya.webp';
import type { Testimonial } from '../model/types';

export const testimonials: readonly Testimonial[] = [
  {
    id: 'tanya',
    quote:
      '“\u00A0I’ve been interested in coding for a while but never taken the jump, until now. I couldn’t recommend this course enough. I’m now in the job of my dreams and so excited about the future.\u00A0”',
    name: 'Tanya Sinclair',
    role: 'UX Engineer',
    photo: tanyaPhoto,
  },
  {
    id: 'john',
    quote:
      '“\u00A0If you want to lay the best foundation possible I’d recommend taking this course. The depth the instructors go into is incredible. I now feel so confident about starting up as a professional developer.\u00A0”',
    name: 'John Tarkpor',
    role: 'Junior Front-end Developer',
    photo: johnPhoto,
  },
];
