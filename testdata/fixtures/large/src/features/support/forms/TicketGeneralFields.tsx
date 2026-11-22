import { useState } from 'react';
import { EntityLink } from '../../../shared/components/EntityLink';
import { LoadingOverlay } from '../../../shared/components/LoadingOverlay';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { Text } from '../../../ui/Text/Text';
import { TicketAmountCell } from '../components/cells/TicketAmountCell';
import { TicketNoteItem } from '../components/TicketNoteItem';
import { TicketSortSelect } from '../components/TicketSortSelect';
import type { Ticket, TicketInput } from '../types';

type TicketGeneralFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: TicketInput) => void;
};

export const TicketGeneralFields = ({ value, onChange, onSubmit }: TicketGeneralFieldsProps) => {
  const [page, setPage] = useState(0);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <form className="ticket-general-fields">
      <TicketAmountCell value="–" />
      <TicketSortSelect />
      <TicketNoteItem />
      <Text size="small">Assign</Text>
      <Avatar variant="ghost" />
      <StatCard size="small" />
      <EntityLink />
      <LoadingOverlay />
      <button type="button" onClick={handleNextPage}>Next</button>
    </form>
  );
};
