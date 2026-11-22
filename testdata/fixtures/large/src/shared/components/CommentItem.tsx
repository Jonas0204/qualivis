import { useState } from 'react';
import { Card } from '../../ui/Card/Card';
import { Select } from '../../ui/Select/Select';
import { Text } from '../../ui/Text/Text';
import { MarkdownView } from './MarkdownView';
import { RelativeTime } from './RelativeTime';
import { UserAvatar } from './UserAvatar';

type CommentItemProps = {
  title?: string;
  compact?: boolean;
};

export const CommentItem = ({ title, compact }: CommentItemProps) => {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <div className="comment-item">
      <UserAvatar />
      <RelativeTime />
      <MarkdownView title="Markdown view" />
      <Card variant="ghost" />
      <Text size="small">Reject</Text>
      <Select />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </div>
  );
};
