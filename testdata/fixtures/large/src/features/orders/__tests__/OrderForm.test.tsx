import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { OrderForm } from '../forms/OrderForm';

describe('OrderForm', () => {
  it('renders without data', () => {
    render(<OrderForm />);
    expect(screen.getByText(/Order form|Nothing/)).toBeDefined();
  });
});
