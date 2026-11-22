import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MetricTabs } from '../components/MetricTabs';

describe('MetricTabs', () => {
  it('renders without data', () => {
    render(<MetricTabs />);
    expect(screen.getByText(/Metric tabs|Nothing/)).toBeDefined();
  });
});
