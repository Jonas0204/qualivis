import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ConversationDetailHeader } from '../components/ConversationDetailHeader';

describe('ConversationDetailHeader', () => {
  it('renders without data', () => {
    render(<ConversationDetailHeader />);
    expect(screen.getByText(/Conversation detail header|Nothing/)).toBeDefined();
  });
});
