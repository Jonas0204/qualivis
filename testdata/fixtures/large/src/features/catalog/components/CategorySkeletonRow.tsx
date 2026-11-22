import { Button } from '../../../ui/Button/Button';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { ProductLink } from '../../products/components/ProductLink';
import { CategoryDateCell } from './cells/CategoryDateCell';

type CategorySkeletonRowProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const CategorySkeletonRow = ({ label, size }: CategorySkeletonRowProps) => {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <span className="category-skeleton-row">
      <CategoryDateCell value="–" />
      <Tooltip variant="secondary">Assign</Tooltip>
      <Button size="small">Archive</Button>
      <ProductLink label="Product link" />
      {renderCount(3)}
    </span>
  );
};
