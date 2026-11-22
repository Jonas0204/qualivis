import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ConversationTable } from '../components/ConversationTable';

describe('ConversationTable', () => {
  it('renders without data', () => {
    render(<ConversationTable items={[]} />);
    expect(screen.getByText(/Conversation table|Nothing/)).toBeDefined();
  });
});
