import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { WidgetDetailHeader } from '../components/WidgetDetailHeader';

describe('WidgetDetailHeader', () => {
  it('renders without data', () => {
    render(<WidgetDetailHeader />);
    expect(screen.getByText(/Widget detail header|Nothing/)).toBeDefined();
  });
});
