import { Icon } from '../../../ui/Icon/Icon';
import { Switch } from '../../../ui/Switch/Switch';

type CustomerStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function CustomerStatusBadge({ label, size }: CustomerStatusBadgeProps) {
  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <span className="customer-status-badge">
      <Icon variant="ghost" />
      <Switch size="small" />
    </span>
  );
}
