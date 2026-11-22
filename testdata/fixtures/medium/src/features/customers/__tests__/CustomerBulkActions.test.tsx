import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CustomerBulkActions } from '../components/CustomerBulkActions';

describe('CustomerBulkActions', () => {
  it('renders without data', () => {
    render(<CustomerBulkActions />);
    expect(screen.getByText(/Customer bulk actions|Nothing/)).toBeDefined();
  });
});
