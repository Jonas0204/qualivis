import React, { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { TableRow } from '../../../ui/TableRow/TableRow';

const ReportHistoryItem = ({ item, onSelect, compact }) => {
  const [selected, setSelected] = useState(null);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleSelect = (id) => {
    setSelected(id);
  };

  return (
    <article className="report-history-item">
      <TableRow variant="ghost" />
      <Button>Reject</Button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </article>
  );
};

export default ReportHistoryItem;
