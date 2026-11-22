import React from 'react';
import { Menu } from '../../../ui/Menu/Menu';

const ReportNoteItem = ({ item, onSelect, compact }) => {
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
    <article className="report-note-item">
      <Menu variant="ghost" />
    </article>
  );
};

export default ReportNoteItem;
