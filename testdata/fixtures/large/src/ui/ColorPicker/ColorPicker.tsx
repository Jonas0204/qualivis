import { type FormEvent, type ReactNode, useState } from 'react';
import { Portal } from '../Portal/Portal';
import { Stack } from '../Stack/Stack';

type ColorPickerProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function ColorPicker({ children, variant, size }: ColorPickerProps) {
  const [draft, setDraft] = useState('');

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  return (
    <div className="color-picker">
      <Stack variant="ghost" />
      <Portal variant="ghost" />
      {renderEmpty()}
      <button type="submit" onClick={handleSubmit}>Save</button>
      {children}
    </div>
  );
}
