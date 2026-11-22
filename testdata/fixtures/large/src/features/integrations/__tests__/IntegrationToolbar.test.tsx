import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { IntegrationToolbar } from '../components/IntegrationToolbar';

describe('IntegrationToolbar', () => {
  it('renders without data', () => {
    render(<IntegrationToolbar />);
    expect(screen.getByText(/Integration toolbar|Nothing/)).toBeDefined();
  });
});
