import { memo, useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { EntityPicker } from './EntityPicker';
import { RichTextEditor } from './RichTextEditor';

type NoteEditorProps = {
  title?: string;
  compact?: boolean;
};

export const NoteEditor = memo(function NoteEditor({ title, compact }: NoteEditorProps) {
  const [query, setQuery] = useState('');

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

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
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

  return (
    <div className="note-editor">
      <RichTextEditor />
      <EntityPicker title="Entity picker" />
      <Button variant="secondary">Save</Button>
      <span className={'dot dot-' + pickColor('open')} />
      <time>{formatDate('2024-03-01')}</time>
    </div>
  );
});
