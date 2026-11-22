import { type ChangeEvent, useState } from 'react';
import { DateRangeFilter } from '../../../shared/components/DateRangeFilter';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { FormField } from '../../../ui/FormField/FormField';
import { Modal } from '../../../ui/Modal/Modal';
import { MemberLink } from '../../users/components/MemberLink';
import type { Ticket } from '../types';
import { TicketCard } from './TicketCard';
import { TicketComments } from './TicketComments';

type TicketTimelineProps = {
  items: Ticket[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const TicketTimeline = ({ items, onSelect, loading }: TicketTimelineProps) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [page, setPage] = useState(0);

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  if (loading) {
    return null;
  }

  return (
    <section className="ticket-timeline">
      <TicketComments items={items} />
      <TicketCard item={items[0]} />
      <FormField size="small" />
      <Modal variant="ghost" />
      <DateRangeFilter title="Date range filter" />
      <UserAvatar />
      <MemberLink label="Member link" />
      <input value={draft} onChange={handleDraftChange} />
      <span className={'dot dot-' + pickColor('open')} />
      {renderEmpty()}
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <dl className="details">
        <dt>Share 1</dt>
        <dd>save</dd>
        <dt>Archive 2</dt>
        <dd>import</dd>
        <dt>Apply 3</dt>
        <dd>refresh</dd>
        <dt>Assign 4</dt>
        <dd>reject</dd>
        <dt>Cancel 5</dt>
        <dd>refresh</dd>
        <dt>Assign 6</dt>
        <dd>send</dd>
      </dl>
    </section>
  );
};
