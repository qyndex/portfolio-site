import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import Hero from '../Hero';

// Mock framer-motion — jsdom lacks ResizeObserver / requestAnimationFrame
vi.mock('framer-motion', () => ({
  motion: new Proxy(
    {},
    {
      get: (_target, key: string) => {
        const Tag = key as keyof JSX.IntrinsicElements;
        return ({ children, ...rest }: React.HTMLAttributes<HTMLElement> & { children?: React.ReactNode }) => {
          const { initial: _i, animate: _a, transition: _t, whileHover: _wh, ...domProps } = rest as Record<string, unknown>;
          return <Tag {...(domProps as React.HTMLAttributes<HTMLElement>)}>{children}</Tag>;
        };
      },
    }
  ),
}));

// Mock Supabase client
const mockSingle = vi.fn();
const mockLimit = vi.fn(() => ({ single: mockSingle }));
const mockSelect = vi.fn(() => ({ limit: mockLimit }));
const mockFrom = vi.fn(() => ({ select: mockSelect }));

vi.mock('../../lib/supabase', () => ({
  supabase: {
    from: (...args: unknown[]) => mockFrom(...args),
  },
}));

beforeEach(() => {
  vi.clearAllMocks();
});

describe('Hero', () => {
  it('shows loading skeleton initially', () => {
    mockSingle.mockReturnValue(new Promise(() => {})); // never resolves
    render(<Hero />);
    expect(screen.getByLabelText(/loading profile/i)).toBeInTheDocument();
  });

  it('renders profile data from Supabase', async () => {
    mockSingle.mockResolvedValue({
      data: {
        id: '1',
        name: 'Jane Dev',
        bio: 'I build things.',
        title: 'Senior Engineer',
        avatar_url: null,
        github_url: 'https://github.com/jane',
        linkedin_url: null,
        twitter_url: null,
        owner_id: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      error: null,
    });

    render(<Hero />);

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Jane Dev');
    });

    expect(screen.getByText('I build things.')).toBeInTheDocument();
    expect(screen.getByText('Senior Engineer')).toBeInTheDocument();
    expect(screen.getByLabelText(/github profile/i)).toHaveAttribute('href', 'https://github.com/jane');
  });

  it('renders fallback when no profile exists', async () => {
    mockSingle.mockResolvedValue({
      data: null,
      error: { code: 'PGRST116', message: 'No rows found' },
    });

    render(<Hero />);

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent("Hi, I'm a Developer");
    });

    expect(screen.getByText('Building great things with code.')).toBeInTheDocument();
  });

  it('shows error message on fetch failure', async () => {
    mockSingle.mockResolvedValue({
      data: null,
      error: { code: 'UNKNOWN', message: 'Connection refused' },
    });

    render(<Hero />);

    await waitFor(() => {
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });

    expect(screen.getByText(/could not load profile/i)).toBeInTheDocument();
  });

  it('renders inside a section element', async () => {
    mockSingle.mockResolvedValue({
      data: null,
      error: { code: 'PGRST116', message: 'No rows found' },
    });

    const { container } = render(<Hero />);

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    });

    expect(container.querySelector('section')).toBeInTheDocument();
  });
});
