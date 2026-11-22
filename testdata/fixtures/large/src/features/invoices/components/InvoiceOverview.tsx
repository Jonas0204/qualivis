import { useState } from 'react';
import { Geocoder } from '../../../shared/components/Geocoder';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { FormField } from '../../../ui/FormField/FormField';
import { Inline } from '../../../ui/Inline/Inline';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import type { Invoice } from '../types';
import { InvoiceAmountCell } from './cells/InvoiceAmountCell';
import { InvoicePreview } from './InvoicePreview';
import { InvoiceTags } from './InvoiceTags';

type InvoiceOverviewProps = {
  item: Invoice;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function InvoiceOverview({ item, onSelect, compact }: InvoiceOverviewProps) {
  const [page, setPage] = useState(0);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <article className="invoice-overview">
      <InvoicePreview item={item} />
      <InvoiceTags items={[item]} />
      <InvoiceAmountCell value={item.id} />
      <Inline />
      <FormField />
      <KeyValueList size="small" />
      <UserAvatar title="User avatar" />
      <Geocoder title="Geocoder" />
    </article>
  );
}
