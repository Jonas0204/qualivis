import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PaymentForm } from '../forms/PaymentForm';

describe('PaymentForm', () => {
  it('renders without data', () => {
    render(<PaymentForm />);
    expect(screen.getByText(/Payment form|Nothing/)).toBeDefined();
  });
});
