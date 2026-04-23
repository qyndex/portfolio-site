import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Contact from '../Contact';

describe('Contact', () => {
  it('renders the section heading', () => {
    render(<Contact />);
    expect(screen.getByRole('heading', { name: /contact/i })).toBeInTheDocument();
  });

  it('renders name, email, and message inputs', () => {
    render(<Contact />);
    expect(screen.getByPlaceholderText(/name/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/message/i)).toBeInTheDocument();
  });

  it('renders the submit button', () => {
    render(<Contact />);
    expect(screen.getByRole('button', { name: /send/i })).toBeInTheDocument();
  });

  it('allows typing into the name input', async () => {
    render(<Contact />);
    const nameInput = screen.getByPlaceholderText(/name/i) as HTMLInputElement;
    await userEvent.type(nameInput, 'Jane Doe');
    expect(nameInput.value).toBe('Jane Doe');
  });

  it('renders a form element', () => {
    const { container } = render(<Contact />);
    expect(container.querySelector('form')).toBeInTheDocument();
  });
});
