import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import { ShipmentStatusBadge } from './ShipmentStatusBadge';

type ShipmentLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function ShipmentLink({ label, size }: ShipmentLinkProps) {
  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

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

  return (
    <span className="shipment-link">
      <ShipmentStatusBadge label="Shipment status badge" />
      <Toolbar variant="ghost" />
      {renderEmpty()}
    </span>
  );
}
