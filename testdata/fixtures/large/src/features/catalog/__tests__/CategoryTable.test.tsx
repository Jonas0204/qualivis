import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CategoryTable } from '../components/CategoryTable';

describe('CategoryTable', () => {
  it('renders without data', () => {
    render(<CategoryTable items={[]} />);
    expect(screen.getByText(/Category table|Nothing/)).toBeDefined();
  });
});
