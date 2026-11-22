import React from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Table } from '../../../ui/Table/Table';
import PurchaseOrderDateCell from '../components/cells/PurchaseOrderDateCell';
import PurchaseOrderSortSelect from '../components/PurchaseOrderSortSelect';
import PurchaseOrderSearchInput from './PurchaseOrderSearchInput';

const PurchaseOrderGeneralFields = ({ value, onChange, onSubmit }) => {
  const isOverdue = (dueAt) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <form className="purchase-order-general-fields">
      <PurchaseOrderDateCell value="–" />
      <PurchaseOrderSortSelect />
      <PurchaseOrderSearchInput />
      <IconButton variant="ghost" />
      <Icon />
      <Table />
    </form>
  );
};

export default PurchaseOrderGeneralFields;
