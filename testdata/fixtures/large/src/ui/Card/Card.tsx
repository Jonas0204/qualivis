import { type ReactNode, useState } from 'react';
import { Button } from '../Button/Button';
import { CardBody } from '../CardBody/CardBody';
import { CardFooter } from '../CardFooter/CardFooter';
import { CardHeader } from '../CardHeader/CardHeader';
import { DateRangePicker } from '../DateRangePicker/DateRangePicker';

type CardProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Card = ({ children, variant, size }: CardProps) => {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <div className="card">
      <CardHeader size="small" />
      <CardBody variant="secondary">Export</CardBody>
      <CardFooter />
      <Button size="small">Assign</Button>
      <DateRangePicker />
      <button type="button" onClick={handleNextPage}>Next</button>
      <dl className="details">
        <dt>Filter 1</dt>
        <dd>print</dd>
        <dt>Share 2</dt>
        <dd>cancel</dd>
        <dt>Download 3</dt>
        <dd>duplicate</dd>
        <dt>Share 4</dt>
        <dd>export</dd>
        <dt>Approve 5</dt>
        <dd>details</dd>
        <dt>Edit 6</dt>
        <dd>import</dd>
        <dt>Assign 7</dt>
        <dd>approve</dd>
      </dl>
      {children}
    </div>
  );
};
