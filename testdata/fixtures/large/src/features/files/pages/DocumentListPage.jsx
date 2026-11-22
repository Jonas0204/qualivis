import { useEffect, useState } from 'react';
import { PageContent } from '../../../layout/PageContent';
import { ImportStepUpload } from '../../../shared/components/ImportStepUpload';
import { RichTextEditor } from '../../../shared/components/RichTextEditor';
import { Heading } from '../../../ui/Heading/Heading';
import { Stack } from '../../../ui/Stack/Stack';
import { DocumentActivityPanel } from '../components/DocumentActivityPanel';
import { DocumentAttachments } from '../components/DocumentAttachments';
import { DocumentTabs } from '../components/DocumentTabs';
import { DocumentTimeline } from '../components/DocumentTimeline';
import { DocumentToolbar } from '../components/DocumentToolbar';
import { DocumentExportDialog } from '../dialogs/DocumentExportDialog';
import { useDocuments } from '../hooks/useDocuments';

export default function DocumentListPage() {
  const { data, isLoading, error } = useDocuments();
  const items = data ?? [];
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    document.title = 'Document list page';
  }, []);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const isOverdue = (dueAt) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const pickColor = (status) => {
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

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const formatAmount = (cents) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const canEdit = (role) => {
    return role === 'admin' || role === 'owner';
  };

  const formatDate = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleSelect = (id) => {
    setSelected(id);
  };

  const renderCount = (count) => {
    return <span className="badge">{count}</span>;
  };

  const validate = (values) => {
    const errors = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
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
    <div className="document-list-page">
      <PageContent>
        <DocumentActivityPanel items={items} />
        <DocumentTabs />
        <DocumentToolbar />
        <DocumentTimeline items={items} />
        {open && <DocumentExportDialog item={items[0]} onClose={handleClose} />}
        <DocumentAttachments items={items} />
        <Stack size="small" />
        <Heading>Reject</Heading>
        <RichTextEditor />
        <ImportStepUpload title="Import step upload" />
        {renderEmpty()}
        <span className={'dot dot-' + pickColor('open')} />
        <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
        <strong>{formatAmount(129900)}</strong>
        <time>{formatDate('2024-03-01')}</time>
        <button type="button" onClick={handleOpen}>Open</button>
        <dl className="details">
          <dt>Send 1</dt>
          <dd>archive</dd>
          <dt>Share 2</dt>
          <dd>refresh</dd>
          <dt>Import 3</dt>
          <dd>reject</dd>
          <dt>Edit 4</dt>
          <dd>approve</dd>
          <dt>Filter 5</dt>
          <dd>edit</dd>
          <dt>Archive 6</dt>
          <dd>archive</dd>
          <dt>Duplicate 7</dt>
          <dd>import</dd>
          <dt>Clear 8</dt>
          <dd>refresh</dd>
          <dt>Details 9</dt>
          <dd>archive</dd>
          <dt>Save 10</dt>
          <dd>import</dd>
          <dt>Import 11</dt>
          <dd>share</dd>
          <dt>Archive 12</dt>
          <dd>import</dd>
          <dt>Assign 13</dt>
          <dd>edit</dd>
          <dt>Edit 14</dt>
          <dd>archive</dd>
          <dt>Apply 15</dt>
          <dd>filter</dd>
          <dt>Duplicate 16</dt>
          <dd>clear</dd>
          <dt>Cancel 17</dt>
          <dd>save</dd>
          <dt>Apply 18</dt>
          <dd>print</dd>
          <dt>Details 19</dt>
          <dd>save</dd>
          <dt>Edit 20</dt>
          <dd>filter</dd>
          <dt>Details 21</dt>
          <dd>print</dd>
          <dt>Delete 22</dt>
          <dd>filter</dd>
          <dt>Download 23</dt>
          <dd>details</dd>
          <dt>Delete 24</dt>
          <dd>approve</dd>
          <dt>Save 25</dt>
          <dd>import</dd>
          <dt>Archive 26</dt>
          <dd>cancel</dd>
          <dt>Reject 27</dt>
          <dd>clear</dd>
          <dt>Clear 28</dt>
          <dd>apply</dd>
        </dl>
      </PageContent>
    </div>
  );
}
