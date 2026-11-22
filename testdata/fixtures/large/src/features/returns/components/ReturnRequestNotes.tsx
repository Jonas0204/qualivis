import { ErrorBoundaryFallback } from '../../../shared/components/ErrorBoundaryFallback';
import { Switch } from '../../../ui/Switch/Switch';
import { ReturnRequestPicker } from '../forms/ReturnRequestPicker';
import type { ReturnRequest } from '../types';
import { ReturnRequestTooltip } from './ReturnRequestTooltip';

type ReturnRequestNotesProps = {
  items: ReturnRequest[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function ReturnRequestNotes({ items, onSelect, loading }: ReturnRequestNotesProps) {
  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  if (loading) {
    return null;
  }

  return (
    <section className="return-request-notes">
      <ReturnRequestTooltip label="Return request tooltip" />
      <ReturnRequestPicker />
      <Switch size="small" />
      <ErrorBoundaryFallback />
    </section>
  );
}
