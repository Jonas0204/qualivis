import { InviteDialog } from '../../../shared/components/InviteDialog';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { Heading } from '../../../ui/Heading/Heading';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { CustomerSearchInput } from '../forms/CustomerSearchInput';
import type { Customer } from '../types';
import { CustomerOwnerCell } from './cells/CustomerOwnerCell';
import { CustomerCommentItem } from './CustomerCommentItem';

type CustomerSummaryProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function CustomerSummary({ item, onSelect, compact }: CustomerSummaryProps) {
  if (!item) {
    return null;
  }

  return (
    <article className="customer-summary">
      <CustomerSearchInput />
      <CustomerCommentItem item={item} />
      <CustomerOwnerCell value={item.id} />
      <Skeleton />
      <Heading size="small">Import</Heading>
      <Button variant="secondary">Print</Button>
      <UserAvatar />
      <InviteDialog />
    </article>
  );
}
