import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import Projects from '../Projects';

// Mock framer-motion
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
const mockOrder = vi.fn();
const mockSelect = vi.fn(() => ({ order: mockOrder }));
const mockFrom = vi.fn(() => ({ select: mockSelect }));

vi.mock('../../lib/supabase', () => ({
  supabase: {
    from: (...args: unknown[]) => mockFrom(...args),
  },
}));

const sampleProjects = [
  {
    id: '1',
    title: 'Project Alpha',
    description: 'A web application built with React.',
    image_url: null,
    tech_stack: ['React', 'TypeScript'],
    live_url: 'https://alpha.example.com',
    github_url: 'https://github.com/example/alpha',
    featured: true,
    sort_order: 1,
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Project Beta',
    description: 'A mobile-first dashboard.',
    image_url: 'https://example.com/beta.png',
    tech_stack: ['Vite', 'Tailwind'],
    live_url: null,
    github_url: 'https://github.com/example/beta',
    featured: false,
    sort_order: 2,
    created_at: new Date().toISOString(),
  },
];

beforeEach(() => {
  vi.clearAllMocks();
});

describe('Projects', () => {
  it('shows loading skeletons initially', () => {
    mockOrder.mockReturnValue(new Promise(() => {}));
    render(<Projects />);
    expect(screen.getByLabelText(/loading projects/i)).toBeInTheDocument();
  });

  it('renders the section heading', async () => {
    mockOrder.mockResolvedValue({ data: sampleProjects, error: null });
    render(<Projects />);
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /projects/i })).toBeInTheDocument();
    });
  });

  it('renders all project cards', async () => {
    mockOrder.mockResolvedValue({ data: sampleProjects, error: null });
    render(<Projects />);
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /project alpha/i })).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: /project beta/i })).toBeInTheDocument();
    });
  });

  it('renders tech badges for each project', async () => {
    mockOrder.mockResolvedValue({ data: sampleProjects, error: null });
    render(<Projects />);
    await waitFor(() => {
      expect(screen.getByText('React')).toBeInTheDocument();
      expect(screen.getByText('TypeScript')).toBeInTheDocument();
      expect(screen.getByText('Vite')).toBeInTheDocument();
      expect(screen.getByText('Tailwind')).toBeInTheDocument();
    });
  });

  it('renders project descriptions', async () => {
    mockOrder.mockResolvedValue({ data: sampleProjects, error: null });
    render(<Projects />);
    await waitFor(() => {
      expect(screen.getByText(/web application built with react/i)).toBeInTheDocument();
      expect(screen.getByText(/mobile-first dashboard/i)).toBeInTheDocument();
    });
  });

  it('renders featured badge for featured projects', async () => {
    mockOrder.mockResolvedValue({ data: sampleProjects, error: null });
    render(<Projects />);
    await waitFor(() => {
      expect(screen.getByText('Featured')).toBeInTheDocument();
    });
  });

  it('renders live demo and source code links', async () => {
    mockOrder.mockResolvedValue({ data: sampleProjects, error: null });
    render(<Projects />);
    await waitFor(() => {
      expect(screen.getByLabelText(/view project alpha live demo/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/view project alpha source code/i)).toBeInTheDocument();
    });
  });

  it('shows error on fetch failure', async () => {
    mockOrder.mockResolvedValue({ data: null, error: { message: 'Connection refused' } });
    render(<Projects />);
    await waitFor(() => {
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });
    expect(screen.getByText(/could not load projects/i)).toBeInTheDocument();
  });

  it('shows empty state when no projects exist', async () => {
    mockOrder.mockResolvedValue({ data: [], error: null });
    render(<Projects />);
    await waitFor(() => {
      expect(screen.getByText(/no projects yet/i)).toBeInTheDocument();
    });
  });
});
