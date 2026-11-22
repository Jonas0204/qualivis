import { type ChangeEvent, memo, useState } from 'react';
import { FileDropzone } from '../../../shared/components/FileDropzone';
import { Heading } from '../../../ui/Heading/Heading';
import { Spinner } from '../../../ui/Spinner/Spinner';

type WidgetColumnToggleProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const WidgetColumnToggle = memo(function WidgetColumnToggle({ onAction, disabled }: WidgetColumnToggleProps) {
  const [draft, setDraft] = useState('');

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

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <div role="toolbar" className="widget-column-toggle">
      <Spinner size="small" />
      <Heading size="small">Export</Heading>
      <FileDropzone title="File dropzone" />
      <input value={draft} onChange={handleDraftChange} />
    </div>
  );
});
