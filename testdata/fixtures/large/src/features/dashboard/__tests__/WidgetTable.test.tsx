import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { WidgetTable } from '../components/WidgetTable';

describe('WidgetTable', () => {
  it('renders without data', () => {
    render(<WidgetTable items={[]} />);
    expect(screen.getByText(/Widget table|Nothing/)).toBeDefined();
  });
});
