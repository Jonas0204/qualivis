import React, { useState } from 'react';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Button } from '../../../ui/Button/Button';
import { OrderPreview } from '../../orders/components/OrderPreview';
import ReportNoteItem from './ReportNoteItem';

const ReportAttachments = ({ items, onSelect, loading }) => {
  const [query, setQuery] = useState('');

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

  const matchesQuery = (text) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  if (loading) {
    return null;
  }

  return (
    <section className="report-attachments">
      {items.map(item => (
        <ReportNoteItem key={item.id} item={item} />
      ))}
      <Button variant="secondary">Reject</Button>
      <Avatar size="small" />
      {items.map(item => (
        <OrderPreview key={item.id} item={item} />
      ))}
    </section>
  );
};

export default ReportAttachments;
