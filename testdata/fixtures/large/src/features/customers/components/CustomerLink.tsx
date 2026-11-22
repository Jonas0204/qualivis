import { Badge } from '../../../ui/Badge/Badge';

type CustomerLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const CustomerLink = ({ label, size }: CustomerLinkProps) => {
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
    <span className="customer-link">
      <Badge>Archive</Badge>
    </span>
  );
};
