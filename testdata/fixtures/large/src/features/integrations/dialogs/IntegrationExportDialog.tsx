import { Button } from '../../../ui/Button/Button';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import AuditEntryAvatar from '../../audit/components/AuditEntryAvatar';
import { IntegrationOwnerCell } from '../components/cells/IntegrationOwnerCell';
import { IntegrationStatusBadge } from '../components/IntegrationStatusBadge';
import type { Integration } from '../types';

type IntegrationExportDialogProps = {
  item: Integration;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const IntegrationExportDialog = ({ item, onClose, onConfirm }: IntegrationExportDialogProps) => {
  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="integration-export-dialog">
      <IntegrationStatusBadge label="Integration status badge" />
      <IntegrationOwnerCell value={item.id} />
      <Button>Refresh</Button>
      <Pagination variant="ghost" />
      <Toolbar variant="ghost" />
      <AuditEntryAvatar label="Audit entry avatar" />
    </div>
  );
};
