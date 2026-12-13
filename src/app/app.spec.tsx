import { fireEvent, render } from '@solidjs/testing-library';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './app';

const activeAuthor = (container: HTMLElement) => container.querySelector('.slide--active cite')!.textContent;

describe('App (integration)', () => {
  it('renders the page landmarks: heading, main carousel and attribution footer', () => {
    const { getByRole } = render(() => <App />);
    expect(getByRole('heading', { level: 1 }).textContent).toBe('Coding bootcamp testimonials');
    expect(getByRole('main').contains(getByRole('region', { name: 'Student testimonials' }))).toBe(true);
    const footer = getByRole('contentinfo');
    expect(footer.closest('main')).toBeNull();
    expect(footer.textContent).toContain('Coded by 1t1sCooL');
  });

  it('starts with Tanya and cycles through both testimonials with the buttons', async () => {
    const user = userEvent.setup();
    const { getByRole, container } = render(() => <App />);
    expect(activeAuthor(container)).toBe('Tanya Sinclair');

    await user.click(getByRole('button', { name: 'Next testimonial' }));
    expect(activeAuthor(container)).toBe('John Tarkpor');
    expect(container.querySelector('.slide--active blockquote')!.textContent).toContain('lay the best foundation');

    await user.click(getByRole('button', { name: 'Next testimonial' }));
    expect(activeAuthor(container)).toBe('Tanya Sinclair');

    await user.click(getByRole('button', { name: 'Previous testimonial' }));
    expect(activeAuthor(container)).toBe('John Tarkpor');
  });

  it('switches slides with the arrow keys anywhere on the page', async () => {
    const user = userEvent.setup();
    const { container } = render(() => <App />);
    await user.keyboard('{ArrowRight}');
    expect(activeAuthor(container)).toBe('John Tarkpor');
    await user.keyboard('{ArrowLeft}{ArrowLeft}');
    expect(activeAuthor(container)).toBe('John Tarkpor');
    fireEvent.keyDown(document.body, { key: 'ArrowRight', ctrlKey: true });
    expect(activeAuthor(container)).toBe('John Tarkpor');
  });

  it('keeps the hidden slide out of the tab order and accessibility tree', async () => {
    const user = userEvent.setup();
    const { container, getByRole } = render(() => <App />);
    const [tanya, john] = Array.from(container.querySelectorAll('figure.slide'));
    expect(tanya.hasAttribute('inert')).toBe(false);
    expect(john.hasAttribute('inert')).toBe(true);
    await user.click(getByRole('button', { name: 'Next testimonial' }));
    expect(tanya.hasAttribute('inert')).toBe(true);
    expect(john.hasAttribute('inert')).toBe(false);
  });

  it('keeps focus on the pressed control while slides change', async () => {
    const user = userEvent.setup();
    const { getByRole } = render(() => <App />);
    const next = getByRole('button', { name: 'Next testimonial' });
    await user.click(next);
    expect(document.activeElement).toBe(next);
    await user.tab();
    await user.tab({ shift: true });
    expect(document.activeElement).toBe(next);
  });
});
