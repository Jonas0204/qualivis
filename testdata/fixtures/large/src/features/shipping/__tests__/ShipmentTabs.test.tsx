import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ShipmentTabs } from '../components/ShipmentTabs';

describe('ShipmentTabs', () => {
  it('renders without data', () => {
    render(<ShipmentTabs />);
    expect(screen.getByText(/Shipment tabs|Nothing/)).toBeDefined();
  });
});
