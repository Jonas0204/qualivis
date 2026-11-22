import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StockItemOverview } from '../components/StockItemOverview';

describe('StockItemOverview', () => {
  it('renders without data', () => {
    render(<StockItemOverview />);
    expect(screen.getByText(/Stock item overview|Nothing/)).toBeDefined();
  });
});
