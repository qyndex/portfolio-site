import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Contact from '../Contact';

// Mock Supabase client
const mockInsert = vi.fn();
const mockFrom = vi.fn(() => ({ insert: mockInsert }));

vi.mock('../../lib/supabase', () => ({
  supabase: {
    from: (...args: unknown[]) => mockFrom(...args),
  },
}));

beforeEach(() => {
  vi.clearAllMocks();
});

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

  it('shows validation errors when submitting empty form', async () => {
    render(<Contact />);
    await userEvent.click(screen.getByRole('button', { name: /send/i }));

    expect(screen.getByText(/name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/email is required/i)).toBeInTheDocument();
    expect(screen.getByText(/message is required/i)).toBeInTheDocument();
  });

  it('shows validation error for invalid email', async () => {
    render(<Contact />);

    await userEvent.type(screen.getByPlaceholderText(/name/i), 'Jane');
    await userEvent.type(screen.getByPlaceholderText(/email/i), 'not-an-email');
    await userEvent.type(screen.getByPlaceholderText(/message/i), 'This is a valid message');
    await userEvent.click(screen.getByRole('button', { name: /send/i }));

    expect(screen.getByText(/valid email address/i)).toBeInTheDocument();
  });

  it('shows validation error for short message', async () => {
    render(<Contact />);

    await userEvent.type(screen.getByPlaceholderText(/name/i), 'Jane');
    await userEvent.type(screen.getByPlaceholderText(/email/i), 'jane@example.com');
    await userEvent.type(screen.getByPlaceholderText(/message/i), 'Hi');
    await userEvent.click(screen.getByRole('button', { name: /send/i }));

    expect(screen.getByText(/at least 10 characters/i)).toBeInTheDocument();
  });

  it('submits successfully and shows success message', async () => {
    mockInsert.mockResolvedValue({ data: null, error: null });

    render(<Contact />);

    await userEvent.type(screen.getByPlaceholderText(/name/i), 'Jane Doe');
    await userEvent.type(screen.getByPlaceholderText(/email/i), 'jane@example.com');
    await userEvent.type(screen.getByPlaceholderText(/message/i), 'Hello, this is a test message!');
    await userEvent.click(screen.getByRole('button', { name: /send/i }));

    await waitFor(() => {
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    expect(screen.getByText(/thanks for your message/i)).toBeInTheDocument();

    // Form should be cleared
    expect(screen.getByPlaceholderText(/name/i)).toHaveValue('');
    expect(screen.getByPlaceholderText(/email/i)).toHaveValue('');
    expect(screen.getByPlaceholderText(/message/i)).toHaveValue('');

    // Verify Supabase was called correctly
    expect(mockFrom).toHaveBeenCalledWith('contact_submissions');
    expect(mockInsert).toHaveBeenCalledWith({
      name: 'Jane Doe',
      email: 'jane@example.com',
      message: 'Hello, this is a test message!',
    });
  });

  it('shows error message on submission failure', async () => {
    mockInsert.mockResolvedValue({ data: null, error: { message: 'Database error' } });

    render(<Contact />);

    await userEvent.type(screen.getByPlaceholderText(/name/i), 'Jane Doe');
    await userEvent.type(screen.getByPlaceholderText(/email/i), 'jane@example.com');
    await userEvent.type(screen.getByPlaceholderText(/message/i), 'Hello, this is a test message!');
    await userEvent.click(screen.getByRole('button', { name: /send/i }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });

    expect(screen.getByText(/database error/i)).toBeInTheDocument();
  });

  it('disables the submit button while sending', async () => {
    mockInsert.mockReturnValue(new Promise(() => {})); // never resolves

    render(<Contact />);

    await userEvent.type(screen.getByPlaceholderText(/name/i), 'Jane Doe');
    await userEvent.type(screen.getByPlaceholderText(/email/i), 'jane@example.com');
    await userEvent.type(screen.getByPlaceholderText(/message/i), 'Hello, this is a test message!');
    await userEvent.click(screen.getByRole('button', { name: /send message/i }));

    const button = screen.getByRole('button', { name: /send message/i });
    expect(button).toBeDisabled();
    expect(button).toHaveTextContent('Sending...');
  });

  it('clears validation errors when user types', async () => {
    render(<Contact />);

    // Submit empty to trigger errors
    await userEvent.click(screen.getByRole('button', { name: /send/i }));
    expect(screen.getByText(/name is required/i)).toBeInTheDocument();

    // Type into name field — error should clear
    await userEvent.type(screen.getByPlaceholderText(/name/i), 'J');

    expect(screen.queryByText(/name is required/i)).not.toBeInTheDocument();
  });
});
