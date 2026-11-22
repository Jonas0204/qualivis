import { type ChangeEvent, memo, useEffect, useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { EntityPicker } from './EntityPicker';
import { RichTextEditor } from './RichTextEditor';

type NoteEditorProps = {
  title?: string;
  compact?: boolean;
};

export const NoteEditor = memo(function NoteEditor({ title, compact }: NoteEditorProps) {
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <div className="note-editor">
      <RichTextEditor title="Rich text editor" />
      <EntityPicker title="Entity picker" />
      <Button size="small">Send</Button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <time>{formatDate('2024-03-01')}</time>
      <dl className="details">
        <dt>Delete 1</dt>
        <dd>download</dd>
        <dt>Cancel 2</dt>
        <dd>reject</dd>
        <dt>Assign 3</dt>
        <dd>print</dd>
        <dt>Delete 4</dt>
        <dd>clear</dd>
        <dt>Details 5</dt>
        <dd>print</dd>
        <dt>Cancel 6</dt>
        <dd>save</dd>
      </dl>
    </div>
  );
});
