import { useState } from 'react';
import { IconButton } from '../../ui/IconButton/IconButton';
import { AttachmentList } from './AttachmentList';
import { DateLabel } from './DateLabel';

type WidgetFrameProps = {
  title?: string;
  compact?: boolean;
};

export function WidgetFrame({ title, compact }: WidgetFrameProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleClose = () => {
    setOpen(false);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <div className="widget-frame">
      <AttachmentList items={[]} />
      <DateLabel title="Date label" />
      <IconButton size="small" />
      {renderCount(3)}
    </div>
  );
}
