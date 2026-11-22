import { useState } from 'react';
import { CodeBlock } from '../../../shared/components/CodeBlock';
import { Badge } from '../../../ui/Badge/Badge';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import type { Payment } from '../types';
import { PaymentAssignee } from './PaymentAssignee';
import { PaymentAttachmentItem } from './PaymentAttachmentItem';
import { PaymentHistory } from './PaymentHistory';
import { PaymentMetaList } from './PaymentMetaList';
import { PaymentPriorityIcon } from './PaymentPriorityIcon';

type PaymentOverviewProps = {
  item: Payment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function PaymentOverview({ item, onSelect, compact }: PaymentOverviewProps) {
  const [query, setQuery] = useState('');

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

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  if (!item) {
    return null;
  }

  return (
    <article className="payment-overview">
      <PaymentAssignee item={item} />
      <PaymentHistory items={[item]} />
      <PaymentMetaList item={item} />
      <PaymentPriorityIcon label="Payment priority icon" />
      <PaymentAttachmentItem item={item} />
      <DropdownMenu variant="ghost" />
      <Badge size="small">Share</Badge>
      <Checkbox variant="ghost" />
      <CodeBlock title="Code block" />
    </article>
  );
}
