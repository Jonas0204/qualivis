import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemberToolbar } from '../components/MemberToolbar';

describe('MemberToolbar', () => {
  it('renders without data', () => {
    render(<MemberToolbar />);
    expect(screen.getByText(/Member toolbar|Nothing/)).toBeDefined();
  });
});
