import { memo, useState } from 'react';
import { Modal } from '../../../../ui/Modal/Modal';

type ProductIdCellProps = {
  value: string;
};

export const ProductIdCell = memo(function ProductIdCell({ value }: ProductIdCellProps) {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <span className="product-id-cell">
      <Modal />
    </span>
  );
});
