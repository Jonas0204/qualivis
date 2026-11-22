import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ReviewActivityPanel } from '../components/ReviewActivityPanel';

describe('ReviewActivityPanel', () => {
  it('renders without data', () => {
    render(<ReviewActivityPanel items={[]} />);
    expect(screen.getByText(/Review activity panel|Nothing/)).toBeDefined();
  });
});
