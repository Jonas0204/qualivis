import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StockItemDetailHeader } from '../components/StockItemDetailHeader';

describe('StockItemDetailHeader', () => {
  it('renders without data', () => {
    render(<StockItemDetailHeader />);
    expect(screen.getByText(/Stock item detail header|Nothing/)).toBeDefined();
  });
});
