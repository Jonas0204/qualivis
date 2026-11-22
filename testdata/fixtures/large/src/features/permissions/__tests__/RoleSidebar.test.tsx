import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RoleSidebar } from '../components/RoleSidebar';

describe('RoleSidebar', () => {
  it('renders without data', () => {
    render(<RoleSidebar />);
    expect(screen.getByText(/Role sidebar|Nothing/)).toBeDefined();
  });
});
