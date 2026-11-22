import { type FormEvent, type ReactNode, useState } from 'react';

type SegmentedControlProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const SegmentedControl = ({ children, variant, size }: SegmentedControlProps) => {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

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

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div className="segmented-control">
      <button type="submit" onClick={handleSubmit}>Save</button>
      {children}
    </div>
  );
};
