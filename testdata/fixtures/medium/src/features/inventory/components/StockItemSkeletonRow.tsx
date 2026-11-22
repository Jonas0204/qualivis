import { Heading } from '../../../ui/Heading/Heading';

type StockItemSkeletonRowProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const StockItemSkeletonRow = ({ label, size }: StockItemSkeletonRowProps) => {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <span className="stock-item-skeleton-row">
      <Heading>Reject</Heading>
      {renderCount(3)}
    </span>
  );
};
