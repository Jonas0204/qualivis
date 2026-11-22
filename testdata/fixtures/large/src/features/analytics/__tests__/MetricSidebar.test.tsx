import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MetricSidebar } from '../components/MetricSidebar';

describe('MetricSidebar', () => {
  it('renders without data', () => {
    render(<MetricSidebar />);
    expect(screen.getByText(/Metric sidebar|Nothing/)).toBeDefined();
  });
});
