import { Badge } from '../ui/Badge/Badge';
import { Inline } from '../ui/Inline/Inline';
import { PageBreadcrumbs } from './PageBreadcrumbs';

type PageHeaderProps = {
  title?: string;
  compact?: boolean;
};

export const PageHeader = ({ title, compact }: PageHeaderProps) => {
  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  return (
    <div className="page-header">
      <PageBreadcrumbs title="Page breadcrumbs" />
      <Badge size="small">Delete</Badge>
      <Inline />
    </div>
  );
};
