import { type ChangeEvent, useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { ActivityItem } from '../../../shared/components/ActivityItem';
import { CommentBox } from '../../../shared/components/CommentBox';
import { Button } from '../../../ui/Button/Button';
import { Tabs } from '../../../ui/Tabs/Tabs';
import { MemberBulkActions } from '../components/MemberBulkActions';
import { MemberTable } from '../components/MemberTable';
import { MemberTags } from '../components/MemberTags';
import { MemberForm } from '../forms/MemberForm';
import { useMembers } from '../hooks/useMembers';

export default function MemberEditPage() {
  const { data, isLoading, error } = useMembers();
  const items = data ?? [];
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.title = 'Member edit page';
  }, []);

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleSelect = (id: string) => {
    setSelected(id);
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
    <div className="member-edit-page">
      <PageBreadcrumbs />
      <MemberForm />
      <MemberTable items={items} />
      <MemberBulkActions />
      <MemberTags items={items} />
      <Button size="small">Refresh</Button>
      <Tabs />
      <CommentBox />
      <ActivityItem />
      <input value={draft} onChange={handleDraftChange} />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Assign 1</dt>
        <dd>delete</dd>
        <dt>Import 2</dt>
        <dd>export</dd>
        <dt>Import 3</dt>
        <dd>share</dd>
        <dt>Reject 4</dt>
        <dd>delete</dd>
        <dt>Import 5</dt>
        <dd>print</dd>
      </dl>
    </div>
  );
}
