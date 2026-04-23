import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Hero from '../Hero';

// framer-motion uses ResizeObserver and requestAnimationFrame which are absent in jsdom.
// Mock the library so animations are rendered as plain divs.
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

describe('Hero', () => {
  it('renders the heading', () => {
    render(<Hero />);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it('renders the sub-heading description text', () => {
    render(<Hero />);
    expect(screen.getByText(/building great things/i)).toBeInTheDocument();
  });

  it('renders inside a section element', () => {
    const { container } = render(<Hero />);
    expect(container.querySelector('section')).toBeInTheDocument();
  });
});
