import { useState } from 'react';
import { MarkdownView } from '../../../shared/components/MarkdownView';
import { RelativeTime } from '../../../shared/components/RelativeTime';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Button } from '../../../ui/Button/Button';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { Text } from '../../../ui/Text/Text';
import { IntegrationQuickView } from '../dialogs/IntegrationQuickView';

type IntegrationTooltipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

const IntegrationTooltip = ({ label, size }: IntegrationTooltipProps) => {
  const [sort, setSort] = useState('name');

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <span className="integration-tooltip">
      <Avatar size="small" />
      <Button>Apply</Button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </span>
  );
};

type IntegrationBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function IntegrationBulkActions({ onAction, disabled }: IntegrationBulkActionsProps) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="integration-bulk-actions">
      {open && <IntegrationQuickView onClose={handleClose} />}
      <IntegrationTooltip label="Integration tooltip" />
      <Skeleton variant="ghost" />
      <Text size="small">Delete</Text>
      <RelativeTime title="Relative time" />
      <MarkdownView title="Markdown view" />
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
}
