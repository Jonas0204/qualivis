import { useState } from 'react';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { PaymentStatusBadge } from '../../payments/components/PaymentStatusBadge';
import { InvoiceGeneralFields } from '../forms/InvoiceGeneralFields';
import { InvoiceSearchInput } from '../forms/InvoiceSearchInput';
import { InvoiceCard } from './InvoiceCard';
import { InvoiceChartPanel } from './InvoiceChartPanel';
import { InvoicePreview } from './InvoicePreview';

type InvoiceTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const InvoiceTabs = ({ onAction, disabled }: InvoiceTabsProps) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <div role="toolbar" className="invoice-tabs">
      <InvoicePreview />
      <InvoiceGeneralFields />
      <InvoiceCard />
      <InvoiceChartPanel />
      <InvoiceSearchInput />
      <Checkbox variant="ghost" />
      <PaymentStatusBadge label="Payment status badge" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <strong>{formatAmount(129900)}</strong>
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" onClick={handleReset}>Reset</button>
      <dl className="details">
        <dt>Export 1</dt>
        <dd>assign</dd>
        <dt>Filter 2</dt>
        <dd>filter</dd>
        <dt>Share 3</dt>
        <dd>filter</dd>
        <dt>Import 4</dt>
        <dd>print</dd>
        <dt>Import 5</dt>
        <dd>clear</dd>
      </dl>
    </div>
  );
};
