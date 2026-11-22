import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PaymentSidebar } from '../components/PaymentSidebar';

describe('PaymentSidebar', () => {
  it('renders without data', () => {
    render(<PaymentSidebar />);
    expect(screen.getByText(/Payment sidebar|Nothing/)).toBeDefined();
  });
});
