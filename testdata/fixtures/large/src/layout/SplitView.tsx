import { type ReactNode, useState } from 'react';
import { TableCell } from '../ui/TableCell/TableCell';
import { ResizablePanel } from './ResizablePanel';

type SplitViewProps = {
  children?: ReactNode;
};

export const SplitView = ({ children }: SplitViewProps) => {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <div className="split-view">
      <ResizablePanel>
        <TableCell variant="ghost" />
        <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
        {children}
      </ResizablePanel>
    </div>
  );
};
