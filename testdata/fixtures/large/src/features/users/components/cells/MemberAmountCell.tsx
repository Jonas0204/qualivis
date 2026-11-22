import { useState } from 'react';
import { Stack } from '../../../../ui/Stack/Stack';
import { Switch } from '../../../../ui/Switch/Switch';

type MemberAmountCellProps = {
  value: string;
};

export function MemberAmountCell({ value }: MemberAmountCellProps) {
  const [expanded, setExpanded] = useState(false);

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const pickColor = (status: string) => {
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

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <span className="member-amount-cell">
      <Switch variant="ghost" />
      <Stack />
      {renderCount(3)}
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      {renderEmpty()}
      <time>{formatDate('2024-03-01')}</time>
      <dl className="details">
        <dt>Delete 1</dt>
        <dd>refresh</dd>
        <dt>Clear 2</dt>
        <dd>cancel</dd>
        <dt>Clear 3</dt>
        <dd>duplicate</dd>
        <dt>Import 4</dt>
        <dd>refresh</dd>
        <dt>Edit 5</dt>
        <dd>print</dd>
        <dt>Print 6</dt>
        <dd>reject</dd>
        <dt>Export 7</dt>
        <dd>save</dd>
      </dl>
    </span>
  );
}
