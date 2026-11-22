import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SubscriptionToolbar } from '../components/SubscriptionToolbar';

describe('SubscriptionToolbar', () => {
  it('renders without data', () => {
    render(<SubscriptionToolbar />);
    expect(screen.getByText(/Subscription toolbar|Nothing/)).toBeDefined();
  });
});
