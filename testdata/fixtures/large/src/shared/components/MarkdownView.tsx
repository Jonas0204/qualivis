import { useState } from 'react';
import { Alert } from '../../ui/Alert/Alert';
import { Avatar } from '../../ui/Avatar/Avatar';
import { Button } from '../../ui/Button/Button';

type MarkdownViewProps = {
  title?: string;
  compact?: boolean;
};

export const MarkdownView = ({ title, compact }: MarkdownViewProps) => {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <div className="markdown-view">
      <Avatar size="small" />
      <Button size="small">Approve</Button>
      <Alert variant="secondary">Approve</Alert>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </div>
  );
};
