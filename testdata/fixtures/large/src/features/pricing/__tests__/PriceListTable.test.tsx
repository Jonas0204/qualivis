import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PriceListTable } from '../components/PriceListTable';

describe('PriceListTable', () => {
  it('renders without data', () => {
    render(<PriceListTable items={[]} />);
    expect(screen.getByText(/Price list table|Nothing/)).toBeDefined();
  });
});
