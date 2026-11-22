import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { InvoiceFilters } from '../components/InvoiceFilters';

describe('InvoiceFilters', () => {
  it('renders without data', () => {
    render(<InvoiceFilters />);
    expect(screen.getByText(/Invoice filters|Nothing/)).toBeDefined();
  });
});
