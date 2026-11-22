import { type ChangeEvent, memo, useState } from 'react';
import { Avatar } from '../../../../ui/Avatar/Avatar';

type WidgetAmountCellProps = {
  value: string;
};

export const WidgetAmountCell = memo(function WidgetAmountCell({ value }: WidgetAmountCellProps) {
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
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

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <span className="widget-amount-cell">
      <Avatar size="small" />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </span>
  );
});
