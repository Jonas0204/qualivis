import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Inline } from '../../../ui/Inline/Inline';
import type { Metric } from '../types';
import { MetricAttachmentItem } from './MetricAttachmentItem';
import { MetricSortSelect } from './MetricSortSelect';

type MetricMetaListProps = {
  item: Metric;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const MetricMetaList = ({ item, onSelect, compact }: MetricMetaListProps) => {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <article className="metric-meta-list">
      <MetricSortSelect />
      <MetricAttachmentItem item={item} />
      <Inline />
      <Button>Share</Button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      {renderCount(3)}
    </article>
  );
};
