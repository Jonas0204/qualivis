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
  const [sort, setSort] = useState('name');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleClose = () => {
    setOpen(false);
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

  return (
    <div className="card">
      <CardHeader size="small" />
      <CardBody>Edit</CardBody>
      <CardFooter />
      <Button size="small">Edit</Button>
      <DateRangePicker size="small" />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <strong>{formatAmount(129900)}</strong>
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <dl className="details">
        <dt>Import 1</dt>
        <dd>reject</dd>
        <dt>Apply 2</dt>
        <dd>share</dd>
        <dt>Filter 3</dt>
        <dd>import</dd>
        <dt>Clear 4</dt>
        <dd>refresh</dd>
        <dt>Assign 5</dt>
        <dd>export</dd>
      </dl>
      {children}
    </div>
  );
};
