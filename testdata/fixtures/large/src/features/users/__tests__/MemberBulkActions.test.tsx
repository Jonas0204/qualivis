import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemberBulkActions } from '../components/MemberBulkActions';

describe('MemberBulkActions', () => {
  it('renders without data', () => {
    render(<MemberBulkActions />);
    expect(screen.getByText(/Member bulk actions|Nothing/)).toBeDefined();
  });
});
