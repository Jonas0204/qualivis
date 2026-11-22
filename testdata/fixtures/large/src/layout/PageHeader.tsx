import { useState } from 'react';
import { Badge } from '../ui/Badge/Badge';
import { Inline } from '../ui/Inline/Inline';
import { PageBreadcrumbs } from './PageBreadcrumbs';

type PageHeaderProps = {
  title?: string;
  compact?: boolean;
};

export const PageHeader = ({ title, compact }: PageHeaderProps) => {
  const [expanded, setExpanded] = useState(false);

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <div className="page-header">
      <PageBreadcrumbs />
      <Badge size="small">Print</Badge>
      <Inline size="small" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </div>
  );
};
