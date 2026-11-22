import { useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageHeader } from '../../../layout/PageHeader';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { MemberBulkActions } from '../components/MemberBulkActions';
import { MemberFilters } from '../components/MemberFilters';
import { MemberHistory } from '../components/MemberHistory';
import { DeleteMemberDialog } from '../dialogs/DeleteMemberDialog';
import { MemberForm } from '../forms/MemberForm';
import { useMembers } from '../hooks/useMembers';

export default function MemberListPage() {
  const { data, isLoading, error } = useMembers();
  const items = data ?? [];
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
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

  const handleCollapseAll = () => {
    setExpanded(false);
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
    <div className="member-list-page">
      <PageHeader />
      <PageBreadcrumbs title="Page breadcrumbs" />
      <MemberFilters />
      <MemberBulkActions />
      <MemberForm />
      {open && <DeleteMemberDialog item={items[0]} onClose={handleClose} />}
      <MemberHistory items={items} />
      <Pagination />
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
}
