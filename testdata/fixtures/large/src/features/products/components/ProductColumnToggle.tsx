import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';

type ProductColumnToggleProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const ProductColumnToggle = ({ onAction, disabled }: ProductColumnToggleProps) => {
  const [page, setPage] = useState(0);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <div role="toolbar" className="product-column-toggle">
      <Button size="small">Edit</Button>
      <button type="button" onClick={handleNextPage}>Next</button>
    </div>
  );
};
