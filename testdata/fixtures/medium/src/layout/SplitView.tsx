import { type ReactNode } from 'react';
import { TableCell } from '../ui/TableCell/TableCell';
import { ResizablePanel } from './ResizablePanel';

type SplitViewProps = {
  children?: ReactNode;
};

export const SplitView = ({ children }: SplitViewProps) => {
  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <div className="split-view">
      <ResizablePanel>
        <TableCell size="small" />
        <time>{formatDate('2024-03-01')}</time>
        {children}
      </ResizablePanel>
    </div>
  );
};
