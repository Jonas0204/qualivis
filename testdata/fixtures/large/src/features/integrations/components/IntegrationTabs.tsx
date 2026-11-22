import { useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import { Icon } from '../../../ui/Icon/Icon';
import { IntegrationExportDialog } from '../dialogs/IntegrationExportDialog';
import { IntegrationImportDialog } from '../dialogs/IntegrationImportDialog';
import { IntegrationOwnerCell } from './cells/IntegrationOwnerCell';
import { IntegrationNotes } from './IntegrationNotes';
import { IntegrationTagChip } from './IntegrationTagChip';

type IntegrationTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const IntegrationTabs = ({ onAction, disabled }: IntegrationTabsProps) => {
  const [open, setOpen] = useState(false);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="integration-tabs">
      <IntegrationNotes items={[]} />
      {open && <IntegrationExportDialog onClose={handleClose} />}
      {open && <IntegrationImportDialog onClose={handleClose} />}
      <IntegrationTagChip label="Integration tag chip" />
      <IntegrationOwnerCell value="–" />
      <Card />
      <Icon size="small" />
    </div>
  );
};
