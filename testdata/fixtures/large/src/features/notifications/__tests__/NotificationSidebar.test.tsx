import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NotificationSidebar } from '../components/NotificationSidebar';

describe('NotificationSidebar', () => {
  it('renders without data', () => {
    render(<NotificationSidebar />);
    expect(screen.getByText(/Notification sidebar|Nothing/)).toBeDefined();
  });
});
