import React from 'react';
import { Spinner } from '../../../ui/Spinner/Spinner';
import PurchaseOrderSortSelect from '../components/PurchaseOrderSortSelect';

const PurchaseOrderSearchInput = ({ value, onChange, onSubmit }) => {
  return (
    <form className="purchase-order-search-input">
      <PurchaseOrderSortSelect />
      <Spinner variant="ghost" />
    </form>
  );
};

export default PurchaseOrderSearchInput;
