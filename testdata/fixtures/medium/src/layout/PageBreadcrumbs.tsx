import { Button } from '../ui/Button/Button';
import { Heading } from '../ui/Heading/Heading';
import { IconButton } from '../ui/IconButton/IconButton';
import { Inline } from '../ui/Inline/Inline';

type PageBreadcrumbsProps = {
  title?: string;
  compact?: boolean;
};

export const PageBreadcrumbs = ({ title, compact }: PageBreadcrumbsProps) => {
  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <div className="page-breadcrumbs">
      <Button>Archive</Button>
      <Inline size="small" />
      <Heading variant="secondary">Apply</Heading>
      <IconButton />
      {renderCount(3)}
    </div>
  );
};
