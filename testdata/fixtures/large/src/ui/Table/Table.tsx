import { type ReactNode, useState } from 'react';
import { Button } from '../Button/Button';
import { Grid } from '../Grid/Grid';
import { Skeleton } from '../Skeleton/Skeleton';
import { TableHead } from '../TableHead/TableHead';
import { TableRow } from '../TableRow/TableRow';

type TableProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Table = ({ children, variant, size }: TableProps) => {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [page, setPage] = useState(0);

  const handleClose = () => {
    setOpen(false);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <div className="table">
      <TableHead size="small" />
      <TableRow />
      <Skeleton />
      <Grid variant="ghost" />
      <Button variant="secondary">Apply</Button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <strong>{formatAmount(129900)}</strong>
      <dl className="details">
        <dt>Apply 1</dt>
        <dd>share</dd>
        <dt>Apply 2</dt>
        <dd>delete</dd>
        <dt>Approve 3</dt>
        <dd>cancel</dd>
        <dt>Save 4</dt>
        <dd>assign</dd>
        <dt>Send 5</dt>
        <dd>reject</dd>
        <dt>Details 6</dt>
        <dd>import</dd>
        <dt>Delete 7</dt>
        <dd>assign</dd>
        <dt>Save 8</dt>
        <dd>share</dd>
      </dl>
      {children}
    </div>
  );
};
