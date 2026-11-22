import React, { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';

const SupplierColumnToggle = ({ onAction, disabled }) => {
  const [draft, setDraft] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [open, setOpen] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const summarize = (values) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const pickColor = (status) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  return (
    <div role="toolbar" className="supplier-column-toggle">
      <Icon variant="ghost" />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <span className={'dot dot-' + pickColor('open')} />
    </div>
  );
};

export default SupplierColumnToggle;
