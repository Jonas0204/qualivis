import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TicketFilters } from '../components/TicketFilters';

describe('TicketFilters', () => {
  it('renders without data', () => {
    render(<TicketFilters />);
    expect(screen.getByText(/Ticket filters|Nothing/)).toBeDefined();
  });
});
