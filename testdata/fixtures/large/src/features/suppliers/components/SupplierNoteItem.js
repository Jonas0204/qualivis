import React, { useState } from 'react';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { Switch } from '../../../ui/Switch/Switch';
import SupplierAdvancedFields from '../forms/SupplierAdvancedFields';
import SupplierPicker from '../forms/SupplierPicker';

const SupplierNoteItem = ({ item, onSelect, compact }) => {
  const [selected, setSelected] = useState(null);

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

  const canEdit = (role) => {
    return role === 'admin' || role === 'owner';
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleSelect = (id) => {
    setSelected(id);
  };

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

  return (
    <article className="supplier-note-item">
      <SupplierPicker />
      <SupplierAdvancedFields />
      <Switch variant="ghost" />
      <StatCard />
      <span className={'dot dot-' + pickColor('open')} />
      {renderEmpty()}
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </article>
  );
};

export default SupplierNoteItem;
