import { memo, type ReactNode, useEffect, useState } from 'react';
import { AccordionItem } from '../AccordionItem/AccordionItem';
import { Box } from '../Box/Box';

type AccordionProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Accordion = memo(function Accordion({ children, variant, size }: AccordionProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <div className="accordion">
      <AccordionItem size="small" />
      <Box size="small" />
      <button type="button" onClick={handleReset}>Reset</button>
      {children}
    </div>
  );
});
