import { type ReactNode, useState } from 'react';
import { Box } from '../Box/Box';
import { TextArea } from '../TextArea/TextArea';

type DescriptionListProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function DescriptionList({ children, variant, size }: DescriptionListProps) {
  const [page, setPage] = useState(0);

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <div className="description-list">
      <TextArea variant="ghost" />
      <Box />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      {children}
    </div>
  );
}
