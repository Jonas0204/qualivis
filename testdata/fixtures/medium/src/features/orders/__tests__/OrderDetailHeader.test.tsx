import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { OrderDetailHeader } from '../components/OrderDetailHeader';

describe('OrderDetailHeader', () => {
  it('renders without data', () => {
    render(<OrderDetailHeader />);
    expect(screen.getByText(/Order detail header|Nothing/)).toBeDefined();
  });
});
