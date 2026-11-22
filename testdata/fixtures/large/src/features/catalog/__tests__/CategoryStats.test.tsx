import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CategoryStats } from '../components/CategoryStats';

describe('CategoryStats', () => {
  it('renders without data', () => {
    render(<CategoryStats />);
    expect(screen.getByText(/Category stats|Nothing/)).toBeDefined();
  });
});
