import { useState } from 'react';
import { ExportButton } from '../../../shared/components/ExportButton';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Button } from '../../../ui/Button/Button';
import { Switch } from '../../../ui/Switch/Switch';
import { ArchiveStockItemDialog } from '../dialogs/ArchiveStockItemDialog';
import { StockItemQuickView } from '../dialogs/StockItemQuickView';
import type { StockItem } from '../types';

type StockItemStatsProps = {
  item: StockItem;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const StockItemStats = ({ item, onSelect, compact }: StockItemStatsProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="stock-item-stats">
      {open && <StockItemQuickView item={item} onClose={handleClose} />}
      {open && <ArchiveStockItemDialog item={item} onClose={handleClose} />}
      <Button size="small">Apply</Button>
      <Avatar variant="ghost" />
      <Switch />
      <ExportButton />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Edit 1</dt>
        <dd>cancel</dd>
        <dt>Save 2</dt>
        <dd>share</dd>
        <dt>Edit 3</dt>
        <dd>delete</dd>
        <dt>Details 4</dt>
        <dd>apply</dd>
        <dt>Assign 5</dt>
        <dd>details</dd>
        <dt>Archive 6</dt>
        <dd>share</dd>
      </dl>
    </article>
  );
};
