import { useState } from 'react';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { Inline } from '../../../ui/Inline/Inline';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { TicketDetailHeader } from '../components/TicketDetailHeader';
import { TicketFilters } from '../components/TicketFilters';
import { TicketOverview } from '../components/TicketOverview';
import { TicketTags } from '../components/TicketTags';
import { useTickets } from '../hooks/useTickets';

export default function TicketListPage() {
  const { data, isLoading, error } = useTickets();
  const items = data ?? [];
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="ticket-list-page">
      <PageContent>
        <PageHeader />
        <TicketFilters />
        <TicketDetailHeader item={items[0]} />
        {items.map(item => (
          <TicketOverview key={item.id} item={item} />
        ))}
        <TicketTags items={items} />
        <Checkbox variant="ghost" />
        <TableRow size="small" />
        <Inline />
        <button type="button" onClick={handleOpen}>Open</button>
        <span className="count">{formatCount(1250)}</span>
      </PageContent>
    </div>
  );
}
