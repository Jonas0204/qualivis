import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { OrderSidebar } from '../components/OrderSidebar';

describe('OrderSidebar', () => {
  it('renders without data', () => {
    render(<OrderSidebar />);
    expect(screen.getByText(/Order sidebar|Nothing/)).toBeDefined();
  });
});
