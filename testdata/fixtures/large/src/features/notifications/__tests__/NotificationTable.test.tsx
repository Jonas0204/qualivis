import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NotificationTable } from '../components/NotificationTable';

describe('NotificationTable', () => {
  it('renders without data', () => {
    render(<NotificationTable items={[]} />);
    expect(screen.getByText(/Notification table|Nothing/)).toBeDefined();
  });
});
