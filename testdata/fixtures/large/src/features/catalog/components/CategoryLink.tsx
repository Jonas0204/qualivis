import { Badge } from '../../../ui/Badge/Badge';
import { Icon } from '../../../ui/Icon/Icon';

type CategoryLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const CategoryLink = ({ label, size }: CategoryLinkProps) => {
  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <span className="category-link">
      <Badge variant="secondary">Apply</Badge>
      <Icon variant="ghost" />
      {renderEmpty()}
      <time>{formatDate('2024-03-01')}</time>
    </span>
  );
};
