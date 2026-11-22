import { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Modal } from '../../../ui/Modal/Modal';
import { CustomerPreview } from '../../customers/components/CustomerPreview';

export const DocumentColumnToggle = ({ onAction, disabled }) => {
  const [sort, setSort] = useState('name');

  const handleSort = (key) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const formatDate = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const exportCsv = (rows) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <div role="toolbar" className="document-column-toggle">
      <Modal variant="ghost" />
      <Icon size="small" />
      <CustomerPreview />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <time>{formatDate('2024-03-01')}</time>
    </div>
  );
};
