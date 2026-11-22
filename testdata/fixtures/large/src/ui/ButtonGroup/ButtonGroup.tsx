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
  const [page, setPage] = useState(0);

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <div className="button-group">
      <Button size="small">Details</Button>
      <Grid size="small" />
      <Box />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      {children}
    </div>
  );
}
