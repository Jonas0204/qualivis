import { useState } from 'react';
import { PageTitle } from '../../../shared/components/PageTitle';
import { Select } from '../../../ui/Select/Select';
import { NotificationImportDialog } from '../dialogs/NotificationImportDialog';
import { NotificationAdvancedFields } from '../forms/NotificationAdvancedFields';
import type { Notification } from '../types';
import { NotificationDateCell } from './cells/NotificationDateCell';
import { NotificationHistoryItem } from './NotificationHistoryItem';
import { NotificationMetaList } from './NotificationMetaList';
import { NotificationSummary } from './NotificationSummary';

type NotificationOverviewProps = {
  item: Notification;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const NotificationOverview = ({ item, onSelect, compact }: NotificationOverviewProps) => {
  const [open, setOpen] = useState(false);

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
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

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="notification-overview">
      {open && <NotificationImportDialog item={item} onClose={handleClose} />}
      <NotificationSummary item={item} />
      <NotificationMetaList item={item} />
      <NotificationAdvancedFields />
      <NotificationDateCell value={item.id} />
      <NotificationHistoryItem item={item} />
      <Select />
      <PageTitle />
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Filter 1</dt>
        <dd>delete</dd>
        <dt>Share 2</dt>
        <dd>clear</dd>
        <dt>Details 3</dt>
        <dd>download</dd>
        <dt>Clear 4</dt>
        <dd>cancel</dd>
        <dt>Duplicate 5</dt>
        <dd>edit</dd>
      </dl>
    </article>
  );
};
