import { useEffect, useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { Text } from '../../../ui/Text/Text';
import { ShipmentCommentItem } from '../components/ShipmentCommentItem';
import { ShipmentSkeletonRow } from '../components/ShipmentSkeletonRow';
import type { Shipment } from '../types';

type ShipmentQuickViewProps = {
  item: Shipment;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const ShipmentQuickView = ({ item, onClose, onConfirm }: ShipmentQuickViewProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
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

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <div role="dialog" className="shipment-quick-view">
      <ShipmentSkeletonRow label="Shipment skeleton row" />
      <ShipmentCommentItem item={item} />
      <Text size="small">Filter</Text>
      <Checkbox size="small" />
      <Badge size="small">Assign</Badge>
      <time>{formatDate('2024-03-01')}</time>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <dl className="details">
        <dt>Clear 1</dt>
        <dd>cancel</dd>
        <dt>Download 2</dt>
        <dd>download</dd>
        <dt>Download 3</dt>
        <dd>export</dd>
        <dt>Clear 4</dt>
        <dd>assign</dd>
        <dt>Details 5</dt>
        <dd>filter</dd>
        <dt>Cancel 6</dt>
        <dd>save</dd>
        <dt>Details 7</dt>
        <dd>filter</dd>
        <dt>Clear 8</dt>
        <dd>print</dd>
      </dl>
    </div>
  );
};
