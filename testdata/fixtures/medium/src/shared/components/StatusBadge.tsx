import { TableRow } from '../../ui/TableRow/TableRow';

type StatusBadgeProps = {
  title?: string;
  compact?: boolean;
};

export const StatusBadge = ({ title, compact }: StatusBadgeProps) => {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <div className="status-badge">
      <TableRow />
    </div>
  );
};
