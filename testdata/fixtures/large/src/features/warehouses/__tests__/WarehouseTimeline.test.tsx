import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { WarehouseTimeline } from '../components/WarehouseTimeline';

describe('WarehouseTimeline', () => {
  it('renders without data', () => {
    render(<WarehouseTimeline items={[]} />);
    expect(screen.getByText(/Warehouse timeline|Nothing/)).toBeDefined();
  });
});
