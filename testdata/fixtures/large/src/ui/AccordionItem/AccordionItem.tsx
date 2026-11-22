import { type ReactNode, useEffect, useState } from 'react';
import { Combobox } from '../Combobox/Combobox';

type AccordionItemProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const AccordionItem = ({ children, variant, size }: AccordionItemProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <div className="accordion-item">
      <Combobox />
      <strong>{formatAmount(129900)}</strong>
      {children}
    </div>
  );
};
