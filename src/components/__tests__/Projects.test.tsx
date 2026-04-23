import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Projects from '../Projects';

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

describe('Projects', () => {
  it('renders the section heading', () => {
    render(<Projects />);
    expect(screen.getByRole('heading', { name: /projects/i })).toBeInTheDocument();
  });

  it('renders all project cards', () => {
    render(<Projects />);
    expect(screen.getByRole('heading', { name: /project alpha/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /project beta/i })).toBeInTheDocument();
  });

  it('renders tech badges for each project', () => {
    render(<Projects />);
    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(screen.getByText('Vite')).toBeInTheDocument();
    expect(screen.getByText('Tailwind')).toBeInTheDocument();
  });

  it('renders project descriptions', () => {
    render(<Projects />);
    expect(screen.getByText(/web application built with react/i)).toBeInTheDocument();
    expect(screen.getByText(/mobile-first dashboard/i)).toBeInTheDocument();
  });
});
