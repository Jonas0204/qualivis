import { type FormEvent, type ReactNode, useState } from 'react';
import { Button } from '../ui/Button/Button';
import { Stack } from '../ui/Stack/Stack';
import { TableRow } from '../ui/TableRow/TableRow';

type PageContentProps = {
  children?: ReactNode;
};

export function PageContent({ children }: PageContentProps) {
  const [draft, setDraft] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [page, setPage] = useState(0);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <div className="page-content">
      <Button>Filter</Button>
      <TableRow variant="ghost" />
      <Stack size="small" />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      {children}
    </div>
  );
}
