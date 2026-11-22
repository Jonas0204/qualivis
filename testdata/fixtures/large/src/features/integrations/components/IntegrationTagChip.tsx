import { ChartCard } from '../../../shared/components/ChartCard';
import { FeatureFlag } from '../../../shared/components/FeatureFlag';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Link } from '../../../ui/Link/Link';

type IntegrationTagChipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const IntegrationTagChip = ({ label, size }: IntegrationTagChipProps) => {
  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <span className="integration-tag-chip">
      <Avatar variant="ghost" />
      <Link variant="secondary">Approve</Link>
      <ChartCard />
      <FeatureFlag />
      <strong>{formatAmount(129900)}</strong>
    </span>
  );
};
