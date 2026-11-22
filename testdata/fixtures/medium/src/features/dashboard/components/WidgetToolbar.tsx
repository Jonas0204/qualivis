import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Modal } from '../../../ui/Modal/Modal';
import { WidgetEmptyState } from './WidgetEmptyState';
import { WidgetHistoryItem } from './WidgetHistoryItem';
import { WidgetMetaList } from './WidgetMetaList';
import { WidgetNoteItem } from './WidgetNoteItem';
import { WidgetSummary } from './WidgetSummary';

type WidgetToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function WidgetToolbar({ onAction, disabled }: WidgetToolbarProps) {
  const [query, setQuery] = useState('');

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <div role="toolbar" className="widget-toolbar">
      <WidgetSummary />
      <WidgetMetaList />
      <WidgetEmptyState label="Widget empty state" />
      <WidgetNoteItem />
      <WidgetHistoryItem />
      <Modal />
      <Button>Clear</Button>
    </div>
  );
}
