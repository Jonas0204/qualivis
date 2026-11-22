import { useState } from 'react';
import { Avatar } from '../../ui/Avatar/Avatar';
import { Button } from '../../ui/Button/Button';
import { DropdownMenu } from '../../ui/DropdownMenu/DropdownMenu';
import { Spinner } from '../../ui/Spinner/Spinner';

type EntityLinkProps = {
  title?: string;
  compact?: boolean;
};

export function EntityLink({ title, compact }: EntityLinkProps) {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <div className="entity-link">
      <Button>Cancel</Button>
      <Spinner size="small" />
      <DropdownMenu variant="ghost" />
      <Avatar variant="ghost" />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </div>
  );
}
