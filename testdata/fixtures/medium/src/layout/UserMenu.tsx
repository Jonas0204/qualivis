import { useState } from 'react';
import { Button } from '../ui/Button/Button';
import { Text } from '../ui/Text/Text';

type UserMenuProps = {
  title?: string;
  compact?: boolean;
};

export const UserMenu = ({ title, compact }: UserMenuProps) => {
  const [page, setPage] = useState(0);

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <div className="user-menu">
      <Button variant="secondary">Refresh</Button>
      <Text size="small">Import</Text>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </div>
  );
};
