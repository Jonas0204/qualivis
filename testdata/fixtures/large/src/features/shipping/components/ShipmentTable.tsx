import { useEffect, useState } from 'react';
import { UserName } from '../../../shared/components/UserName';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Table } from '../../../ui/Table/Table';
import { Text } from '../../../ui/Text/Text';
import { DeleteShipmentDialog } from '../dialogs/DeleteShipmentDialog';
import type { Shipment } from '../types';
import { ShipmentAssignee } from './ShipmentAssignee';

type ShipmentTableProps = {
  items: Shipment[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const ShipmentTable = ({ items, onSelect, loading }: ShipmentTableProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="shipment-table">
      {open && <DeleteShipmentDialog item={items[0]} onClose={handleClose} />}
      {items.map(item => (
        <ShipmentAssignee key={item.id} item={item} />
      ))}
      <Table size="small" />
      <Text size="small">Share</Text>
      <IconButton variant="ghost" />
      <UserName />
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
};
