import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProductBulkActions } from '../components/ProductBulkActions';

describe('ProductBulkActions', () => {
  it('renders without data', () => {
    render(<ProductBulkActions />);
    expect(screen.getByText(/Product bulk actions|Nothing/)).toBeDefined();
  });
});
