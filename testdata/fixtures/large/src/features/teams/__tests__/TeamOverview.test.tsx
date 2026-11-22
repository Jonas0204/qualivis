import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TeamOverview } from '../components/TeamOverview';

describe('TeamOverview', () => {
  it('renders without data', () => {
    render(<TeamOverview />);
    expect(screen.getByText(/Team overview|Nothing/)).toBeDefined();
  });
});
