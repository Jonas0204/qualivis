import React, { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { TextInput } from '../../../ui/TextInput/TextInput';
import PurchaseOrderAmountCell from './cells/PurchaseOrderAmountCell';

const PurchaseOrderTagChip = ({ label, size }) => {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const validate = (values) => {
    const errors = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const parseFilters = (search) => {
    const filters = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const formatPercent = (ratio) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <span className="purchase-order-tag-chip">
      <PurchaseOrderAmountCell value="–" />
      <Button variant="secondary">Duplicate</Button>
      <TextInput variant="ghost" />
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Import 1</dt>
        <dd>print</dd>
        <dt>Filter 2</dt>
        <dd>export</dd>
        <dt>Assign 3</dt>
        <dd>filter</dd>
        <dt>Delete 4</dt>
        <dd>details</dd>
        <dt>Cancel 5</dt>
        <dd>refresh</dd>
      </dl>
    </span>
  );
};

export default PurchaseOrderTagChip;
