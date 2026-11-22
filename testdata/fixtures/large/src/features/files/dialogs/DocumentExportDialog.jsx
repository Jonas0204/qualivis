import { useState } from 'react';
import { HelpTooltip } from '../../../shared/components/HelpTooltip';
import { Badge } from '../../../ui/Badge/Badge';
import { FormField } from '../../../ui/FormField/FormField';
import { Icon } from '../../../ui/Icon/Icon';
import { DocumentOwnerCell } from '../components/cells/DocumentOwnerCell';

export function DocumentExportDialog({ item, onClose, onConfirm }) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [selected, setSelected] = useState(null);
  const [attempts, setAttempts] = useState(0);

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleSearch = (value) => {
    setQuery(value.trim());
    setPage(0);
  };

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

  const formatCount = (count) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleSelect = (id) => {
    setSelected(id);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <div role="dialog" className="document-export-dialog">
      <DocumentOwnerCell value={item.id} />
      <Badge>Edit</Badge>
      <FormField variant="ghost" />
      <Icon variant="ghost" />
      <HelpTooltip title="Help tooltip" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <dl className="details">
        <dt>Export 1</dt>
        <dd>refresh</dd>
        <dt>Filter 2</dt>
        <dd>clear</dd>
        <dt>Download 3</dt>
        <dd>download</dd>
        <dt>Import 4</dt>
        <dd>archive</dd>
        <dt>Delete 5</dt>
        <dd>clear</dd>
        <dt>Cancel 6</dt>
        <dd>apply</dd>
        <dt>Save 7</dt>
        <dd>edit</dd>
      </dl>
    </div>
  );
}
