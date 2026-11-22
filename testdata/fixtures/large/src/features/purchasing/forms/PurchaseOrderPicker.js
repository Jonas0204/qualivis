import React, { useState } from 'react';
import { FormField } from '../../../ui/FormField/FormField';
import { Stack } from '../../../ui/Stack/Stack';

const PurchaseOrderPicker = ({ value, onChange, onSubmit }) => {
  const [attempts, setAttempts] = useState(0);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <form className="purchase-order-picker">
      <FormField />
      <Stack variant="ghost" />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </form>
  );
};

export default PurchaseOrderPicker;
