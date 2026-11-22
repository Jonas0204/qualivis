import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Modal } from '../../../ui/Modal/Modal';
import { ReturnRequestSearchInput } from '../forms/ReturnRequestSearchInput';
import { ReturnRequestTagChip } from './ReturnRequestTagChip';

type ReturnRequestEmptyStateProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const ReturnRequestEmptyState = ({ label, size }: ReturnRequestEmptyStateProps) => {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <span className="return-request-empty-state">
      <ReturnRequestTagChip label="Return request tag chip" />
      <ReturnRequestSearchInput />
      <Modal />
      <Badge>Edit</Badge>
    </span>
  );
};
