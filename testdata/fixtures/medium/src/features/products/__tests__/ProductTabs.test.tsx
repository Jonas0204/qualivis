import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProductTabs } from '../components/ProductTabs';

describe('ProductTabs', () => {
  it('renders without data', () => {
    render(<ProductTabs />);
    expect(screen.getByText(/Product tabs|Nothing/)).toBeDefined();
  });
});
