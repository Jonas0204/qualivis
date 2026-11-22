import { Divider } from '../../../ui/Divider/Divider';

type WarehouseSkeletonRowProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function WarehouseSkeletonRow({ label, size }: WarehouseSkeletonRowProps) {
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
    <span className="warehouse-skeleton-row">
      <Divider />
    </span>
  );
}
