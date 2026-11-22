import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Tag } from '../../../ui/Tag/Tag';
import type { Shipment } from '../types';
import { ShipmentChartPanel } from './ShipmentChartPanel';
import { ShipmentPreview } from './ShipmentPreview';

type ShipmentDetailHeaderProps = {
  item: Shipment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ShipmentDetailHeader = ({ item, onSelect, compact }: ShipmentDetailHeaderProps) => {
  const [expanded, setExpanded] = useState(false);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <article className="shipment-detail-header">
      <ShipmentChartPanel item={item} />
      <ShipmentPreview item={item} />
      <Button size="small">Clear</Button>
      <Tag variant="secondary">Delete</Tag>
      <strong>{formatAmount(129900)}</strong>
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      {renderCount(3)}
      <dl className="details">
        <dt>Filter 1</dt>
        <dd>refresh</dd>
        <dt>Reject 2</dt>
        <dd>approve</dd>
        <dt>Save 3</dt>
        <dd>edit</dd>
        <dt>Refresh 4</dt>
        <dd>send</dd>
        <dt>Archive 5</dt>
        <dd>print</dd>
        <dt>Delete 6</dt>
        <dd>download</dd>
        <dt>Print 7</dt>
        <dd>assign</dd>
        <dt>Save 8</dt>
        <dd>archive</dd>
      </dl>
    </article>
  );
};
