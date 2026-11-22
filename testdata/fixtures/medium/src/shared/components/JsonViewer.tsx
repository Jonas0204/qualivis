import { type ChangeEvent, type FormEvent, useState } from 'react';
import { Stack } from '../../ui/Stack/Stack';
import { FeatureFlag } from './FeatureFlag';
import { FilePreview } from './FilePreview';

type JsonViewerProps = {
  title?: string;
  compact?: boolean;
};

export function JsonViewer({ title, compact }: JsonViewerProps) {
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState('');
  const [page, setPage] = useState(0);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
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

  return (
    <div className="json-viewer">
      <FilePreview />
      <FeatureFlag />
      <Stack />
      <strong>{formatAmount(129900)}</strong>
      <input value={draft} onChange={handleDraftChange} />
      <span className={'dot dot-' + pickColor('open')} />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <dl className="details">
        <dt>Import 1</dt>
        <dd>approve</dd>
        <dt>Download 2</dt>
        <dd>clear</dd>
        <dt>Archive 3</dt>
        <dd>send</dd>
        <dt>Refresh 4</dt>
        <dd>print</dd>
        <dt>Refresh 5</dt>
        <dd>filter</dd>
      </dl>
    </div>
  );
}
