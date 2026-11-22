import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProductFilters } from '../components/ProductFilters';

describe('ProductFilters', () => {
  it('renders without data', () => {
    render(<ProductFilters />);
    expect(screen.getByText(/Product filters|Nothing/)).toBeDefined();
  });
});
