import { type FormEvent, memo, type ReactNode, useState } from 'react';
import { AccordionItem } from '../AccordionItem/AccordionItem';
import { Box } from '../Box/Box';

type AccordionProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Accordion = memo(function Accordion({ children, variant, size }: AccordionProps) {
  const [draft, setDraft] = useState('');

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <div className="accordion">
      <AccordionItem />
      <Box size="small" />
      <button type="submit" onClick={handleSubmit}>Save</button>
      {children}
    </div>
  );
});
