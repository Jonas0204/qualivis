import { useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { Heading } from '../../ui/Heading/Heading';
import { StatCard } from '../../ui/StatCard/StatCard';
import { Tag } from '../../ui/Tag/Tag';
import { UserName } from './UserName';

type CodeBlockProps = {
  title?: string;
  compact?: boolean;
};

export function CodeBlock({ title, compact }: CodeBlockProps) {
  const [page, setPage] = useState(0);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <div className="code-block">
      <UserName title="User name" />
      <StatCard size="small" />
      <Heading size="small">Filter</Heading>
      <Button>Reject</Button>
      <Tag variant="secondary">Print</Tag>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </div>
  );
}
