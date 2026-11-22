import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ReturnRequestTimeline } from '../components/ReturnRequestTimeline';

describe('ReturnRequestTimeline', () => {
  it('renders without data', () => {
    render(<ReturnRequestTimeline items={[]} />);
    expect(screen.getByText(/Return request timeline|Nothing/)).toBeDefined();
  });
});
