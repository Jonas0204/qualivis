import { useEffect, useState } from 'react';
import { PhoneNumber } from '../../../shared/components/PhoneNumber';
import { TextInput } from '../../../ui/TextInput/TextInput';
import { TicketIdCell } from './cells/TicketIdCell';

type TicketPriorityIconProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const TicketPriorityIcon = ({ label, size }: TicketPriorityIconProps) => {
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
    <span className="ticket-priority-icon">
      <TicketIdCell value="–" />
      <TextInput size="small" />
      <PhoneNumber />
      <button type="button" onClick={handleReset}>Reset</button>
    </span>
  );
};
