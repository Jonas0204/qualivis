import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { WidgetTabs } from '../components/WidgetTabs';

describe('WidgetTabs', () => {
  it('renders without data', () => {
    render(<WidgetTabs />);
    expect(screen.getByText(/Widget tabs|Nothing/)).toBeDefined();
  });
});
