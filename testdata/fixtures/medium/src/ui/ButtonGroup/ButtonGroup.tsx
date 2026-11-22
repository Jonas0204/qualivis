import { type ReactNode, useState } from 'react';
import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { Grid } from '../Grid/Grid';

type ButtonGroupProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function ButtonGroup({ children, variant, size }: ButtonGroupProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <div className="button-group">
      <Button variant="secondary">Save</Button>
      <Grid variant="ghost" />
      <Box />
      <button type="button" onClick={handleReset}>Reset</button>
      {children}
    </div>
  );
}
