import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProductDetailHeader } from '../components/ProductDetailHeader';

describe('ProductDetailHeader', () => {
  it('renders without data', () => {
    render(<ProductDetailHeader />);
    expect(screen.getByText(/Product detail header|Nothing/)).toBeDefined();
  });
});
