import { useState } from 'react';
import { IconButton } from '../ui/IconButton/IconButton';
import { Modal } from '../ui/Modal/Modal';

type LanguageSwitcherProps = {
  title?: string;
  compact?: boolean;
};

export function LanguageSwitcher({ title, compact }: LanguageSwitcherProps) {
  const [open, setOpen] = useState(false);

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleClose = () => {
    setOpen(false);
  };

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

  return (
    <div className="language-switcher">
      <IconButton />
      <Modal variant="ghost" />
    </div>
  );
}
