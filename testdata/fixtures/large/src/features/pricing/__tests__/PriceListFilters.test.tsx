import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PriceListFilters } from '../components/PriceListFilters';

describe('PriceListFilters', () => {
  it('renders without data', () => {
    render(<PriceListFilters />);
    expect(screen.getByText(/Price list filters|Nothing/)).toBeDefined();
  });
});
