import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemberDetailHeader } from '../components/MemberDetailHeader';

describe('MemberDetailHeader', () => {
  it('renders without data', () => {
    render(<MemberDetailHeader />);
    expect(screen.getByText(/Member detail header|Nothing/)).toBeDefined();
  });
});
