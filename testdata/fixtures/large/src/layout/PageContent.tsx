import { type ReactNode, useState } from 'react';
import { Button } from '../ui/Button/Button';
import { Stack } from '../ui/Stack/Stack';
import { TableRow } from '../ui/TableRow/TableRow';

type PageContentProps = {
  children?: ReactNode;
};

export function PageContent({ children }: PageContentProps) {
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <div className="page-content">
      <Button size="small">Clear</Button>
      <TableRow variant="ghost" />
      <Stack />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={handleOpen}>Open</button>
      {children}
    </div>
  );
}
