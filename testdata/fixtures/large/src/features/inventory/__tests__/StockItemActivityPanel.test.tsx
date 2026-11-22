import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StockItemActivityPanel } from '../components/StockItemActivityPanel';

describe('StockItemActivityPanel', () => {
  it('renders without data', () => {
    render(<StockItemActivityPanel items={[]} />);
    expect(screen.getByText(/Stock item activity panel|Nothing/)).toBeDefined();
  });
});
