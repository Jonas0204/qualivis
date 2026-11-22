import { memo, useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import type { Shipment } from '../types';

type ShipmentNoteItemProps = {
  item: Shipment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ShipmentNoteItem = memo(function ShipmentNoteItem({ item, onSelect, compact }: ShipmentNoteItemProps) {
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <article className="shipment-note-item">
      <Icon size="small" />
      <KeyValueList variant="ghost" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={handleNextPage}>Next</button>
      {renderCount(3)}
      <dl className="details">
        <dt>Export 1</dt>
        <dd>import</dd>
        <dt>Import 2</dt>
        <dd>archive</dd>
        <dt>Delete 3</dt>
        <dd>download</dd>
        <dt>Download 4</dt>
        <dd>reject</dd>
        <dt>Filter 5</dt>
        <dd>archive</dd>
        <dt>Assign 6</dt>
        <dd>approve</dd>
        <dt>Filter 7</dt>
        <dd>duplicate</dd>
        <dt>Save 8</dt>
        <dd>save</dd>
      </dl>
    </article>
  );
});
