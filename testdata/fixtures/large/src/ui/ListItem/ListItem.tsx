import { type ReactNode, useState } from 'react';
import { Text } from '../Text/Text';

type ListItemProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function ListItem({ children, variant, size }: ListItemProps) {
  const [expanded, setExpanded] = useState(false);
  const [page, setPage] = useState(0);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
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

  return (
    <div className="list-item">
      <Text variant="secondary">Download</Text>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <span className={'dot dot-' + pickColor('open')} />
      <dl className="details">
        <dt>Cancel 1</dt>
        <dd>filter</dd>
        <dt>Share 2</dt>
        <dd>clear</dd>
        <dt>Send 3</dt>
        <dd>filter</dd>
        <dt>Filter 4</dt>
        <dd>archive</dd>
        <dt>Assign 5</dt>
        <dd>import</dd>
      </dl>
      {children}
    </div>
  );
}
