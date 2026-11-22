import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StockItemToolbar } from '../components/StockItemToolbar';

describe('StockItemToolbar', () => {
  it('renders without data', () => {
    render(<StockItemToolbar />);
    expect(screen.getByText(/Stock item toolbar|Nothing/)).toBeDefined();
  });
});
