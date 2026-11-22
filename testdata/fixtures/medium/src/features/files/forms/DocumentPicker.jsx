import { memo, useState } from 'react';
import { Modal } from '../../../ui/Modal/Modal';

export const DocumentPicker = memo(function DocumentPicker({ value, onChange, onSubmit }) {
  const [draft, setDraft] = useState('');

  const formatCount = (count) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleDraftChange = (event) => {
    setDraft(event.target.value);
  };

  return (
    <form className="document-picker">
      <Modal />
      <span className="count">{formatCount(1250)}</span>
      <input value={draft} onChange={handleDraftChange} />
    </form>
  );
});
