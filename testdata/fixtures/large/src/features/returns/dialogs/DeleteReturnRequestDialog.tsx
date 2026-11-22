import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { ReturnRequestLink } from '../components/ReturnRequestLink';
import { ReturnRequestSkeletonRow } from '../components/ReturnRequestSkeletonRow';
import { ReturnRequestSearchInput } from '../forms/ReturnRequestSearchInput';
import type { ReturnRequest } from '../types';

type DeleteReturnRequestDialogProps = {
  item: ReturnRequest;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function DeleteReturnRequestDialog({ item, onClose, onConfirm }: DeleteReturnRequestDialogProps) {
  const [page, setPage] = useState(0);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="delete-return-request-dialog">
      <ReturnRequestLink label="Return request link" />
      <ReturnRequestSearchInput />
      <ReturnRequestSkeletonRow label="Return request skeleton row" />
      <Checkbox variant="ghost" />
      <Button variant="secondary">Import</Button>
    </div>
  );
}
