import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ReviewForm } from '../forms/ReviewForm';

describe('ReviewForm', () => {
  it('renders without data', () => {
    render(<ReviewForm />);
    expect(screen.getByText(/Review form|Nothing/)).toBeDefined();
  });
});
