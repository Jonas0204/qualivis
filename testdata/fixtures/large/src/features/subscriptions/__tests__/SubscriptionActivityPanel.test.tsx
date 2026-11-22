import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SubscriptionActivityPanel } from '../components/SubscriptionActivityPanel';

describe('SubscriptionActivityPanel', () => {
  it('renders without data', () => {
    render(<SubscriptionActivityPanel items={[]} />);
    expect(screen.getByText(/Subscription activity panel|Nothing/)).toBeDefined();
  });
});
