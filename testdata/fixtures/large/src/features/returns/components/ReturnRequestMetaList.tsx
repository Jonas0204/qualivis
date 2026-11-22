import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { ReturnRequestSearchInput } from '../forms/ReturnRequestSearchInput';
import type { ReturnRequest } from '../types';
import { ReturnRequestAttachmentItem } from './ReturnRequestAttachmentItem';
import { ReturnRequestLink } from './ReturnRequestLink';

type ReturnRequestMetaListProps = {
  item: ReturnRequest;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ReturnRequestMetaList = ({ item, onSelect, compact }: ReturnRequestMetaListProps) => {
  if (!item) {
    return null;
  }

  return (
    <article className="return-request-meta-list">
      <ReturnRequestSearchInput />
      <ReturnRequestAttachmentItem item={item} />
      <ReturnRequestLink label="Return request link" />
      <EmptyState />
    </article>
  );
};
