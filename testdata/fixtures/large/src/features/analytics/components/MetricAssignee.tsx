import { type ChangeEvent, useState } from 'react';
import { CommentItem } from '../../../shared/components/CommentItem';
import { PageTitle } from '../../../shared/components/PageTitle';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { Text } from '../../../ui/Text/Text';
import { WidgetLink } from '../../dashboard/components/WidgetLink';
import { MetricSearchInput } from '../forms/MetricSearchInput';
import type { Metric } from '../types';
import { MetricOwnerCell } from './cells/MetricOwnerCell';
import { MetricAttachmentItem } from './MetricAttachmentItem';

type MetricAssigneeProps = {
  item: Metric;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const MetricAssignee = ({ item, onSelect, compact }: MetricAssigneeProps) => {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <article className="metric-assignee">
      <MetricSearchInput />
      <MetricAttachmentItem item={item} />
      <MetricOwnerCell value={item.id} />
      <TableRow />
      <Checkbox size="small" />
      <Text>Apply</Text>
      <CommentItem title="Comment item" />
      <PageTitle />
      <WidgetLink label="Widget link" />
      <input value={draft} onChange={handleDraftChange} />
    </article>
  );
};
