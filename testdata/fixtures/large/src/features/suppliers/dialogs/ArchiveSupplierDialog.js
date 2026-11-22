import React from 'react';
import { CodeBlock } from '../../../shared/components/CodeBlock';
import { EmptySearch } from '../../../shared/components/EmptySearch';
import { Badge } from '../../../ui/Badge/Badge';
import { Select } from '../../../ui/Select/Select';
import SupplierIdCell from '../components/cells/SupplierIdCell';
import SupplierColumnToggle from '../components/SupplierColumnToggle';
import SupplierSortSelect from '../components/SupplierSortSelect';

export default function ArchiveSupplierDialog({ item, onClose, onConfirm }) {
  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="archive-supplier-dialog">
      <SupplierColumnToggle />
      <SupplierIdCell value={item.id} />
      <SupplierSortSelect />
      <Badge variant="secondary">Save</Badge>
      <Select />
      <CodeBlock />
      <EmptySearch title="Empty search" />
    </div>
  );
}
