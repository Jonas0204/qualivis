import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { OrderStats } from '../components/OrderStats';

describe('OrderStats', () => {
  it('renders without data', () => {
    render(<OrderStats />);
    expect(screen.getByText(/Order stats|Nothing/)).toBeDefined();
  });
});
