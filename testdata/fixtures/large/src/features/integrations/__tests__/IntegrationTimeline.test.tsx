import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { IntegrationTimeline } from '../components/IntegrationTimeline';

describe('IntegrationTimeline', () => {
  it('renders without data', () => {
    render(<IntegrationTimeline items={[]} />);
    expect(screen.getByText(/Integration timeline|Nothing/)).toBeDefined();
  });
});
