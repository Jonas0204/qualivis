import { Card } from '../../../ui/Card/Card';

type InvoiceStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const InvoiceStatusBadge = ({ label, size }: InvoiceStatusBadgeProps) => {
  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <span className="invoice-status-badge">
      <Card variant="ghost" />
    </span>
  );
};
