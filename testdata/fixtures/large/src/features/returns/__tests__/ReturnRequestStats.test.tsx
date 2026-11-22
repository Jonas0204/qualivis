import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ReturnRequestStats } from '../components/ReturnRequestStats';

describe('ReturnRequestStats', () => {
  it('renders without data', () => {
    render(<ReturnRequestStats />);
    expect(screen.getByText(/Return request stats|Nothing/)).toBeDefined();
  });
});
