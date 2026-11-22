import { useState } from 'react';
import { FormField } from '../../../ui/FormField/FormField';
import { Modal } from '../../../ui/Modal/Modal';
import { MemberAmountCell } from './cells/MemberAmountCell';

type MemberSkeletonRowProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const MemberSkeletonRow = ({ label, size }: MemberSkeletonRowProps) => {
  const [expanded, setExpanded] = useState(false);

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <span className="member-skeleton-row">
      <MemberAmountCell value="–" />
      <FormField variant="ghost" />
      <Modal size="small" />
    </span>
  );
};
