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
  const [page, setPage] = useState(0);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <div className="comment-item">
      <UserAvatar title="User avatar" />
      <RelativeTime />
      <MarkdownView title="Markdown view" />
      <Card variant="ghost" />
      <Text variant="secondary">Import</Text>
      <Select />
      <button type="button" onClick={handleNextPage}>Next</button>
    </div>
  );
};
