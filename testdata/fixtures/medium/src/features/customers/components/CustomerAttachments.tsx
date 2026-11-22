import { EmailLink } from '../../../shared/components/EmailLink';
import { UserName } from '../../../shared/components/UserName';
import { Table } from '../../../ui/Table/Table';
import type { Customer } from '../types';
import { CustomerColumnToggle } from './CustomerColumnToggle';

type CustomerAttachmentsProps = {
  items: Customer[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const CustomerAttachments = ({ items, onSelect, loading }: CustomerAttachmentsProps) => {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  if (loading) {
    return null;
  }

  return (
    <section className="customer-attachments">
      <CustomerColumnToggle />
      <Table />
      <UserName />
      <EmailLink title="Email link" />
    </section>
  );
};
