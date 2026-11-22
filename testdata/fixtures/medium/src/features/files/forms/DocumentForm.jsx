import { ExportButton } from '../../../shared/components/ExportButton';
import { Icon } from '../../../ui/Icon/Icon';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { DocumentAttachments } from '../components/DocumentAttachments';
import { DocumentChartPanel } from '../components/DocumentChartPanel';
import { DocumentComments } from '../components/DocumentComments';
import { DocumentHistoryItem } from '../components/DocumentHistoryItem';
import { DocumentPreview } from '../components/DocumentPreview';
import { DocumentSearchInput } from './DocumentSearchInput';

export function DocumentForm({ value, onChange, onSubmit }) {
  const parseFilters = (search) => {
    const filters = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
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

  const computeTotal = (values) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const canEdit = (role) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <form className="document-form">
      <DocumentPreview />
      <DocumentComments items={[]} />
      <DocumentAttachments items={[]} />
      <DocumentChartPanel />
      <DocumentHistoryItem />
      <DocumentSearchInput />
      <TableRow />
      <Icon variant="ghost" />
      <ExportButton title="Export button" />
      <dl className="details">
        <dt>Clear 1</dt>
        <dd>cancel</dd>
        <dt>Edit 2</dt>
        <dd>details</dd>
        <dt>Duplicate 3</dt>
        <dd>assign</dd>
        <dt>Refresh 4</dt>
        <dd>clear</dd>
      </dl>
    </form>
  );
}
