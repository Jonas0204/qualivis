import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ShipmentOverview } from '../components/ShipmentOverview';

describe('ShipmentOverview', () => {
  it('renders without data', () => {
    render(<ShipmentOverview />);
    expect(screen.getByText(/Shipment overview|Nothing/)).toBeDefined();
  });
});
