import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SettingStats } from '../components/SettingStats';

describe('SettingStats', () => {
  it('renders without data', () => {
    render(<SettingStats />);
    expect(screen.getByText(/Setting stats|Nothing/)).toBeDefined();
  });
});
