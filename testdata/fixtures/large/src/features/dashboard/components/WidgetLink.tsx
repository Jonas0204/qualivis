import { memo, useState } from 'react';
import { NotesPanel } from '../../../shared/components/NotesPanel';
import { Button } from '../../../ui/Button/Button';

type WidgetLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const WidgetLink = memo(function WidgetLink({ label, size }: WidgetLinkProps) {
  const [page, setPage] = useState(0);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <span className="widget-link">
      <Button variant="secondary">Save</Button>
      <NotesPanel title="Notes panel" />
      <button type="button" onClick={handleNextPage}>Next</button>
    </span>
  );
});
