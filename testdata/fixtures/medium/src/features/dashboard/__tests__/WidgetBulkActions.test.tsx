import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { WidgetBulkActions } from '../components/WidgetBulkActions';

describe('WidgetBulkActions', () => {
  it('renders without data', () => {
    render(<WidgetBulkActions />);
    expect(screen.getByText(/Widget bulk actions|Nothing/)).toBeDefined();
  });
});
