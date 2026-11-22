import { memo, useState } from 'react';
import { Tabs } from '../../../../ui/Tabs/Tabs';

type CategoryAmountCellProps = {
  value: string;
};

export const CategoryAmountCell = memo(function CategoryAmountCell({ value }: CategoryAmountCellProps) {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <span className="category-amount-cell">
      <Tabs />
    </span>
  );
});
