import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SettingTimeline } from '../components/SettingTimeline';

describe('SettingTimeline', () => {
  it('renders without data', () => {
    render(<SettingTimeline items={[]} />);
    expect(screen.getByText(/Setting timeline|Nothing/)).toBeDefined();
  });
});
