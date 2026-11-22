import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CustomerActivityPanel } from '../components/CustomerActivityPanel';

describe('CustomerActivityPanel', () => {
  it('renders without data', () => {
    render(<CustomerActivityPanel items={[]} />);
    expect(screen.getByText(/Customer activity panel|Nothing/)).toBeDefined();
  });
});
