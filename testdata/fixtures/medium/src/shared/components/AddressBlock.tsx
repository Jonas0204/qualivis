import { useState } from 'react';
import { Icon } from '../../ui/Icon/Icon';
import { Inline } from '../../ui/Inline/Inline';
import { Pagination } from '../../ui/Pagination/Pagination';
import { MoneyAmount } from './MoneyAmount';

type AddressBlockProps = {
  title?: string;
  compact?: boolean;
};

export const AddressBlock = ({ title, compact }: AddressBlockProps) => {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <div className="address-block">
      <MoneyAmount title="Money amount" />
      <Pagination />
      <Icon size="small" />
      <Inline size="small" />
    </div>
  );
};
