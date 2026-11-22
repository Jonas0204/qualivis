import { AuditTrail } from '../../../shared/components/AuditTrail';
import { ImportStepUpload } from '../../../shared/components/ImportStepUpload';
import { Link } from '../../../ui/Link/Link';
import { CustomerLink } from '../../customers/components/CustomerLink';
import { OrderAttachmentItem } from '../components/OrderAttachmentItem';
import type { Order, OrderInput } from '../types';

type OrderPickerProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: OrderInput) => void;
};

export const OrderPicker = ({ value, onChange, onSubmit }: OrderPickerProps) => {
  return (
    <form className="order-picker">
      <OrderAttachmentItem />
      <Link size="small">Clear</Link>
      <AuditTrail items={[]} />
      <ImportStepUpload title="Import step upload" />
      <CustomerLink label="Customer link" />
    </form>
  );
};
