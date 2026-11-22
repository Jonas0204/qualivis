import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { InvoiceBulkActions } from '../components/InvoiceBulkActions';

describe('InvoiceBulkActions', () => {
  it('renders without data', () => {
    render(<InvoiceBulkActions />);
    expect(screen.getByText(/Invoice bulk actions|Nothing/)).toBeDefined();
  });
});
