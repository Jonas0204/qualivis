import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Divider } from '../../../ui/Divider/Divider';
import { Modal } from '../../../ui/Modal/Modal';
import { CustomerHistory } from './CustomerHistory';
import { CustomerMetaList } from './CustomerMetaList';
import { CustomerSummary } from './CustomerSummary';

type CustomerToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const CustomerToolbar = ({ onAction, disabled }: CustomerToolbarProps) => {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <div role="toolbar" className="customer-toolbar">
      <CustomerMetaList />
      <CustomerHistory items={[]} />
      <CustomerSummary />
      <Divider size="small" />
      <Button size="small">Apply</Button>
      <Modal />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </div>
  );
};
