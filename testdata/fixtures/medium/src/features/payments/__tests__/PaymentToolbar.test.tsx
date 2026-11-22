import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PaymentToolbar } from '../components/PaymentToolbar';

describe('PaymentToolbar', () => {
  it('renders without data', () => {
    render(<PaymentToolbar />);
    expect(screen.getByText(/Payment toolbar|Nothing/)).toBeDefined();
  });
});
