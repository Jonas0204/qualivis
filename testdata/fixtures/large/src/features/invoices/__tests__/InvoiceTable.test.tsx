import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { InvoiceTable } from '../components/InvoiceTable';

describe('InvoiceTable', () => {
  it('renders without data', () => {
    render(<InvoiceTable items={[]} />);
    expect(screen.getByText(/Invoice table|Nothing/)).toBeDefined();
  });
});
