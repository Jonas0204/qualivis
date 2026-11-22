import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ShipmentTimeline } from '../components/ShipmentTimeline';

describe('ShipmentTimeline', () => {
  it('renders without data', () => {
    render(<ShipmentTimeline items={[]} />);
    expect(screen.getByText(/Shipment timeline|Nothing/)).toBeDefined();
  });
});
