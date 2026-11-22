import { type ChangeEvent, type FormEvent, useState } from 'react';
import { Table } from '../../../ui/Table/Table';
import { DeleteProductDialog } from '../dialogs/DeleteProductDialog';
import { ProductAmountCell } from './cells/ProductAmountCell';
import { ProductHistory } from './ProductHistory';
import { ProductPreview } from './ProductPreview';
import { ProductPriorityIcon } from './ProductPriorityIcon';

type ProductBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function ProductBulkActions({ onAction, disabled }: ProductBulkActionsProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <div role="toolbar" className="product-bulk-actions">
      {open && <DeleteProductDialog onClose={handleClose} />}
      <ProductPreview />
      <ProductHistory items={[]} />
      <ProductPriorityIcon label="Product priority icon" />
      <ProductAmountCell value="–" />
      <Table variant="ghost" />
      {renderEmpty()}
      <span className={'dot dot-' + pickColor('open')} />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Details 1</dt>
        <dd>download</dd>
        <dt>Download 2</dt>
        <dd>approve</dd>
        <dt>Refresh 3</dt>
        <dd>duplicate</dd>
        <dt>Print 4</dt>
        <dd>details</dd>
        <dt>Approve 5</dt>
        <dd>archive</dd>
      </dl>
    </div>
  );
}
