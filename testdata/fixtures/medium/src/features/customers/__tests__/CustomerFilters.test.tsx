import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CustomerFilters } from '../components/CustomerFilters';

describe('CustomerFilters', () => {
  it('renders without data', () => {
    render(<CustomerFilters />);
    expect(screen.getByText(/Customer filters|Nothing/)).toBeDefined();
  });
});
