import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TicketOverview } from '../components/TicketOverview';

describe('TicketOverview', () => {
  it('renders without data', () => {
    render(<TicketOverview />);
    expect(screen.getByText(/Ticket overview|Nothing/)).toBeDefined();
  });
});
