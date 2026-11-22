import { type ChangeEvent, type FormEvent, useState } from 'react';
import { Barcode } from '../../../shared/components/Barcode';
import { DashboardGrid } from '../../../shared/components/DashboardGrid';
import { Inline } from '../../../ui/Inline/Inline';
import { WidgetQuickView } from '../../dashboard/dialogs/WidgetQuickView';
import { MetricOwnerCell } from '../components/cells/MetricOwnerCell';
import { MetricCommentItem } from '../components/MetricCommentItem';
import { MetricLink } from '../components/MetricLink';
import type { Metric, MetricInput } from '../types';

type MetricAdvancedFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: MetricInput) => void;
};

export const MetricAdvancedFields = ({ value, onChange, onSubmit }: MetricAdvancedFieldsProps) => {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="metric-advanced-fields">
      <MetricLink label="Metric link" />
      <MetricOwnerCell value="–" />
      <MetricCommentItem />
      <Inline />
      <Barcode />
      <DashboardGrid />
      {open && <WidgetQuickView onClose={handleClose} />}
      <input value={draft} onChange={handleDraftChange} />
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
};
