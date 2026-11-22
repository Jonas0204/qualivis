import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PromotionForm } from '../forms/PromotionForm';

describe('PromotionForm', () => {
  it('renders without data', () => {
    render(<PromotionForm />);
    expect(screen.getByText(/Promotion form|Nothing/)).toBeDefined();
  });
});
