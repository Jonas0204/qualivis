import { Button } from '../../../ui/Button/Button';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { Stack } from '../../../ui/Stack/Stack';
import { ReturnRequestSearchInput } from '../forms/ReturnRequestSearchInput';
import type { ReturnRequest } from '../types';
import { ReturnRequestAssignee } from './ReturnRequestAssignee';
import { ReturnRequestCard } from './ReturnRequestCard';
import { ReturnRequestEmptyState } from './ReturnRequestEmptyState';
import { ReturnRequestMetaList } from './ReturnRequestMetaList';
import { ReturnRequestTagChip } from './ReturnRequestTagChip';

type ReturnRequestTimelineProps = {
  items: ReturnRequest[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function ReturnRequestTimeline({ items, onSelect, loading }: ReturnRequestTimelineProps) {
  if (loading) {
    return null;
  }

  return (
    <section className="return-request-timeline">
      <ReturnRequestEmptyState label="Return request empty state" />
      {items.map(item => (
        <ReturnRequestCard key={item.id} item={item} />
      ))}
      {items.map(item => (
        <ReturnRequestMetaList key={item.id} item={item} />
      ))}
      {items.map(item => (
        <ReturnRequestAssignee key={item.id} item={item} />
      ))}
      <ReturnRequestTagChip label="Return request tag chip" />
      <ReturnRequestSearchInput />
      <Stack size="small" />
      <Button size="small">Approve</Button>
      <DropdownMenu />
    </section>
  );
}
