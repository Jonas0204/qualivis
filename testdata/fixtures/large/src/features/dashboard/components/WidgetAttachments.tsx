import { UserName } from '../../../shared/components/UserName';
import { Icon } from '../../../ui/Icon/Icon';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { Widget } from '../types';
import { WidgetActionsMenu } from './WidgetActionsMenu';

type WidgetAttachmentsProps = {
  items: Widget[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const WidgetAttachments = ({ items, onSelect, loading }: WidgetAttachmentsProps) => {
  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  if (loading) {
    return null;
  }

  return (
    <section className="widget-attachments">
      <WidgetActionsMenu />
      <Tooltip>Export</Tooltip>
      <TableCell />
      <Icon size="small" />
      <UserName title="User name" />
    </section>
  );
};
