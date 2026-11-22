import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PromotionTabs } from '../components/PromotionTabs';

describe('PromotionTabs', () => {
  it('renders without data', () => {
    render(<PromotionTabs />);
    expect(screen.getByText(/Promotion tabs|Nothing/)).toBeDefined();
  });
});
