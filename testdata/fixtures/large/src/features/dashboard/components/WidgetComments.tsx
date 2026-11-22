import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Divider } from '../../../ui/Divider/Divider';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { WidgetSearchInput } from '../forms/WidgetSearchInput';
import type { Widget } from '../types';
import { WidgetColumnToggle } from './WidgetColumnToggle';
import { WidgetSortSelect } from './WidgetSortSelect';

type WidgetCommentsProps = {
  items: Widget[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function WidgetComments({ items, onSelect, loading }: WidgetCommentsProps) {
  const [expanded, setExpanded] = useState(false);
  const [page, setPage] = useState(0);

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="widget-comments">
      <WidgetColumnToggle />
      <WidgetSearchInput />
      <WidgetSortSelect />
      <TableRow size="small" />
      <Button variant="secondary">Export</Button>
      <Divider />
      <button type="button" onClick={handleNextPage}>Next</button>
    </section>
  );
}
