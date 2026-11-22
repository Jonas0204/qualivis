import { useEffect, useState } from 'react';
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
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <div className="code-block">
      <UserName />
      <StatCard size="small" />
      <Heading variant="secondary">Edit</Heading>
      <Button variant="secondary">Cancel</Button>
      <Tag>Assign</Tag>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </div>
  );
}
