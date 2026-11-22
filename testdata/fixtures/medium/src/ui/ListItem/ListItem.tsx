import { type ReactNode, useState } from 'react';
import { Text } from '../Text/Text';

type ListItemProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function ListItem({ children, variant, size }: ListItemProps) {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('name');
  const [selected, setSelected] = useState<string | null>(null);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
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

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <div className="list-item">
      <Text>Apply</Text>
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <dl className="details">
        <dt>Approve 1</dt>
        <dd>edit</dd>
        <dt>Edit 2</dt>
        <dd>filter</dd>
        <dt>Archive 3</dt>
        <dd>delete</dd>
        <dt>Details 4</dt>
        <dd>import</dd>
        <dt>Delete 5</dt>
        <dd>send</dd>
        <dt>Cancel 6</dt>
        <dd>delete</dd>
        <dt>Assign 7</dt>
        <dd>duplicate</dd>
        <dt>Reject 8</dt>
        <dd>archive</dd>
      </dl>
      {children}
    </div>
  );
}
