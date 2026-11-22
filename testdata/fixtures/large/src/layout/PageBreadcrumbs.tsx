import { useState } from 'react';
import { Button } from '../ui/Button/Button';
import { Heading } from '../ui/Heading/Heading';
import { IconButton } from '../ui/IconButton/IconButton';
import { Inline } from '../ui/Inline/Inline';

type PageBreadcrumbsProps = {
  title?: string;
  compact?: boolean;
};

export const PageBreadcrumbs = ({ title, compact }: PageBreadcrumbsProps) => {
  const [query, setQuery] = useState('');

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <div className="page-breadcrumbs">
      <Button variant="secondary">Delete</Button>
      <Inline size="small" />
      <Heading variant="secondary">Cancel</Heading>
      <IconButton />
    </div>
  );
};
