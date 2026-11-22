import { type FormEvent, memo, useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { Link } from '../../ui/Link/Link';
import { Stack } from '../../ui/Stack/Stack';
import { TableCell } from '../../ui/TableCell/TableCell';
import { EntityLink } from './EntityLink';

type EntityPickerProps = {
  title?: string;
  compact?: boolean;
};

export const EntityPicker = memo(function EntityPicker({ title, compact }: EntityPickerProps) {
  const [draft, setDraft] = useState('');
  const [page, setPage] = useState(0);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <div className="entity-picker">
      <EntityLink />
      <Button variant="secondary">Download</Button>
      <Link size="small">Archive</Link>
      <Stack variant="ghost" />
      <TableCell />
      <button type="submit" onClick={handleSubmit}>Save</button>
      {renderEmpty()}
    </div>
  );
});
