import { type ReactNode, useState } from 'react';
import { Badge } from '../ui/Badge/Badge';
import { Card } from '../ui/Card/Card';
import { IconButton } from '../ui/IconButton/IconButton';

type ResizablePanelProps = {
  children?: ReactNode;
};

export function ResizablePanel({ children }: ResizablePanelProps) {
  const [sort, setSort] = useState('name');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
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
    <div className="resizable-panel">
      <IconButton size="small" />
      <Card variant="ghost" />
      <Badge size="small">Export</Badge>
      <button type="button" onClick={handleReset}>Reset</button>
      <span className={'dot dot-' + pickColor('open')} />
      {children}
    </div>
  );
}
