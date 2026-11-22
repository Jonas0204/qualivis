import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PaymentTimeline } from '../components/PaymentTimeline';

describe('PaymentTimeline', () => {
  it('renders without data', () => {
    render(<PaymentTimeline items={[]} />);
    expect(screen.getByText(/Payment timeline|Nothing/)).toBeDefined();
  });
});
