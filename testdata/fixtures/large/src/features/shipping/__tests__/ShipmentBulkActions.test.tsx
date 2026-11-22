import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ShipmentBulkActions } from '../components/ShipmentBulkActions';

describe('ShipmentBulkActions', () => {
  it('renders without data', () => {
    render(<ShipmentBulkActions />);
    expect(screen.getByText(/Shipment bulk actions|Nothing/)).toBeDefined();
  });
});
