import { type ReactNode, useEffect, useState } from 'react';
import { Avatar } from '../Avatar/Avatar';

type ModalFooterProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const ModalFooter = ({ children, variant, size }: ModalFooterProps) => {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <div className="modal-footer">
      <Avatar variant="ghost" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      {children}
    </div>
  );
};
