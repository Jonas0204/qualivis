import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { WarehouseFilters } from '../components/WarehouseFilters';

describe('WarehouseFilters', () => {
  it('renders without data', () => {
    render(<WarehouseFilters />);
    expect(screen.getByText(/Warehouse filters|Nothing/)).toBeDefined();
  });
});
