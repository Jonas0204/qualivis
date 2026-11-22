import { useState } from 'react';
import { Alert } from '../../ui/Alert/Alert';
import { Avatar } from '../../ui/Avatar/Avatar';
import { Button } from '../../ui/Button/Button';

type MarkdownViewProps = {
  title?: string;
  compact?: boolean;
};

export const MarkdownView = ({ title, compact }: MarkdownViewProps) => {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <div className="markdown-view">
      <Avatar />
      <Button>Edit</Button>
      <Alert size="small">Approve</Alert>
    </div>
  );
};
