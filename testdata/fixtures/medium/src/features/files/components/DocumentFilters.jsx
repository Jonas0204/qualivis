import { useState } from 'react';
import { WidgetFrame } from '../../../shared/components/WidgetFrame';
import { Badge } from '../../../ui/Badge/Badge';
import { DeleteDocumentDialog } from '../dialogs/DeleteDocumentDialog';
import { DocumentChartPanel } from './DocumentChartPanel';
import { DocumentComments } from './DocumentComments';
import { DocumentPriorityIcon } from './DocumentPriorityIcon';
import { DocumentStatusBadge } from './DocumentStatusBadge';
import { DocumentTags } from './DocumentTags';

export function DocumentFilters({ value, onChange, onSubmit }) {
  const [open, setOpen] = useState(false);

  const summarize = (values) => {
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

  return (
    <form className="document-filters">
      <DocumentChartPanel />
      <DocumentTags items={[]} />
      <DocumentComments items={[]} />
      {open && <DeleteDocumentDialog onClose={handleClose} />}
      <DocumentPriorityIcon label="Document priority icon" />
      <DocumentStatusBadge label="Document status badge" />
      <Badge variant="secondary">Export</Badge>
      <WidgetFrame title="Widget frame" />
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
}
