import { type ReactNode, useState } from 'react';
import { TreeItem } from '../TreeItem/TreeItem';

type TreeViewProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const TreeView = ({ children, variant, size }: TreeViewProps) => {
  const [page, setPage] = useState(0);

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

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <div className="tree-view">
      <TreeItem />
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      {children}
    </div>
  );
};
