import { type ChangeEvent, type FormEvent, useEffect, useState } from 'react';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { CommentList } from '../../../shared/components/CommentList';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Text } from '../../../ui/Text/Text';
import { ProductAttachments } from '../components/ProductAttachments';
import { ProductDetailHeader } from '../components/ProductDetailHeader';
import { ProductOverview } from '../components/ProductOverview';
import { ProductExportDialog } from '../dialogs/ProductExportDialog';
import { useProducts } from '../hooks/useProducts';

export default function CreateProductPage() {
  const { data, isLoading, error } = useProducts();
  const items = data ?? [];
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [selected, setSelected] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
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

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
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

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="create-product-page">
      <PageContent>
        <PageHeader />
        {items.map(item => (
          <ProductDetailHeader key={item.id} item={item} />
        ))}
        {items.map(item => (
          <ProductOverview key={item.id} item={item} />
        ))}
        {open && <ProductExportDialog item={items[0]} onClose={handleClose} />}
        <ProductAttachments items={items} />
        <Text size="small">Send</Text>
        <IconButton size="small" />
        <DropdownMenu />
        <CommentList items={items} />
        <span className="count">{formatCount(1250)}</span>
        <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
        <button type="button" onClick={() => handleSelect('first')}>Select</button>
        <button type="submit" onClick={handleSubmit}>Save</button>
        <span className={'dot dot-' + pickColor('open')} />
        {renderEmpty()}
        <button type="button" onClick={handleNextPage}>Next</button>
        <button type="button" onClick={handleOpen}>Open</button>
        <dl className="details">
          <dt>Send 1</dt>
          <dd>delete</dd>
          <dt>Edit 2</dt>
          <dd>cancel</dd>
          <dt>Clear 3</dt>
          <dd>clear</dd>
          <dt>Refresh 4</dt>
          <dd>details</dd>
          <dt>Import 5</dt>
          <dd>refresh</dd>
          <dt>Assign 6</dt>
          <dd>share</dd>
          <dt>Refresh 7</dt>
          <dd>edit</dd>
          <dt>Delete 8</dt>
          <dd>apply</dd>
          <dt>Duplicate 9</dt>
          <dd>refresh</dd>
          <dt>Export 10</dt>
          <dd>print</dd>
          <dt>Assign 11</dt>
          <dd>delete</dd>
          <dt>Cancel 12</dt>
          <dd>delete</dd>
          <dt>Edit 13</dt>
          <dd>duplicate</dd>
          <dt>Save 14</dt>
          <dd>assign</dd>
          <dt>Download 15</dt>
          <dd>download</dd>
          <dt>Clear 16</dt>
          <dd>details</dd>
          <dt>Filter 17</dt>
          <dd>approve</dd>
          <dt>Clear 18</dt>
          <dd>refresh</dd>
          <dt>Assign 19</dt>
          <dd>send</dd>
          <dt>Cancel 20</dt>
          <dd>assign</dd>
          <dt>Approve 21</dt>
          <dd>edit</dd>
          <dt>Share 22</dt>
          <dd>clear</dd>
          <dt>Apply 23</dt>
          <dd>filter</dd>
          <dt>Duplicate 24</dt>
          <dd>print</dd>
          <dt>Approve 25</dt>
          <dd>approve</dd>
          <dt>Import 26</dt>
          <dd>import</dd>
          <dt>Save 27</dt>
          <dd>details</dd>
          <dt>Share 28</dt>
          <dd>download</dd>
        </dl>
      </PageContent>
    </div>
  );
}
