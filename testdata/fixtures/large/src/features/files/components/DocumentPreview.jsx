import { Button } from '../../../ui/Button/Button';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { DocumentAmountCell } from './cells/DocumentAmountCell';
import { DocumentColumnToggle } from './DocumentColumnToggle';
import { DocumentStatusBadge } from './DocumentStatusBadge';

export function DocumentPreview({ item, onSelect, compact }) {
  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <article className="document-preview">
      <DocumentAmountCell value={item.id} />
      <DocumentColumnToggle />
      <DocumentStatusBadge label="Document status badge" />
      <Button variant="secondary">Filter</Button>
      <Pagination />
    </article>
  );
}
