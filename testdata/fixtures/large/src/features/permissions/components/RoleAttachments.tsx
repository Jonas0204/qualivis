import { useState } from 'react';
import { AddressForm } from '../../../shared/components/AddressForm';
import { FilePreview } from '../../../shared/components/FilePreview';
import { Card } from '../../../ui/Card/Card';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { Select } from '../../../ui/Select/Select';
import { RolePicker } from '../forms/RolePicker';
import type { Role } from '../types';
import { RoleIdCell } from './cells/RoleIdCell';

type RoleAttachmentsProps = {
  items: Role[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const RoleAttachments = ({ items, onSelect, loading }: RoleAttachmentsProps) => {
  const [query, setQuery] = useState('');

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  if (loading) {
    return null;
  }

  return (
    <section className="role-attachments">
      {items.map(item => (
        <RoleIdCell key={item.id} value={item.id} />
      ))}
      <RolePicker />
      <Select />
      <Card size="small" />
      <EmptyState variant="ghost" />
      <FilePreview title="File preview" />
      <AddressForm />
    </section>
  );
};
