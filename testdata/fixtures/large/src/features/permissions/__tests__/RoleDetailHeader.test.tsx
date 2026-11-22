import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RoleDetailHeader } from '../components/RoleDetailHeader';

describe('RoleDetailHeader', () => {
  it('renders without data', () => {
    render(<RoleDetailHeader />);
    expect(screen.getByText(/Role detail header|Nothing/)).toBeDefined();
  });
});
