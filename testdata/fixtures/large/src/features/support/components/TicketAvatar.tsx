import { MapView } from '../../../shared/components/MapView';
import { Badge } from '../../../ui/Badge/Badge';
import { TableCell } from '../../../ui/TableCell/TableCell';

type TicketAvatarProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function TicketAvatar({ label, size }: TicketAvatarProps) {
  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  return (
    <span className="ticket-avatar">
      <TableCell size="small" />
      <Badge>Import</Badge>
      <MapView title="Map view" />
    </span>
  );
}
