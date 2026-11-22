import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TeamSidebar } from '../components/TeamSidebar';

describe('TeamSidebar', () => {
  it('renders without data', () => {
    render(<TeamSidebar />);
    expect(screen.getByText(/Team sidebar|Nothing/)).toBeDefined();
  });
});
