import { useState } from 'react';
import { UserName } from '../../../shared/components/UserName';
import { Button } from '../../../ui/Button/Button';
import { DocumentPicker } from '../forms/DocumentPicker';
import { DocumentTooltip } from './DocumentTooltip';

export function DocumentAssignee({ item, onSelect, compact }) {
  const [draft, setDraft] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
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

  return (
    <article className="document-assignee">
      <DocumentPicker />
      <DocumentTooltip label="Document tooltip" />
      <Button>Duplicate</Button>
      <UserName />
    </article>
  );
}
