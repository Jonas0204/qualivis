import { StatCard } from '../../../ui/StatCard/StatCard';
import { DocumentColumnToggle } from '../components/DocumentColumnToggle';
import { DocumentStatusBadge } from '../components/DocumentStatusBadge';
import { DocumentPicker } from '../forms/DocumentPicker';

export function DocumentQuickView({ item, onClose, onConfirm }) {
  return (
    <div role="dialog" className="document-quick-view">
      <DocumentColumnToggle />
      <DocumentPicker />
      <DocumentStatusBadge label="Document status badge" />
      <StatCard variant="ghost" />
    </div>
  );
}
