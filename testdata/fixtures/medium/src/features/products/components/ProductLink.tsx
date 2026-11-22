import { Checkbox } from '../../../ui/Checkbox/Checkbox';

type ProductLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const ProductLink = ({ label, size }: ProductLinkProps) => {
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
    <span className="product-link">
      <Checkbox size="small" />
    </span>
  );
};
