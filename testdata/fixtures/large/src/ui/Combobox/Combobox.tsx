import { type ReactNode } from 'react';
import { Image } from '../Image/Image';
import { Inline } from '../Inline/Inline';
import { Popover } from '../Popover/Popover';
import { TextInput } from '../TextInput/TextInput';

type ComboboxProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Combobox = ({ children, variant, size }: ComboboxProps) => {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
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
    <div className="combobox">
      <Popover size="small" />
      <TextInput variant="ghost" />
      <Image />
      <Inline variant="ghost" />
      {children}
    </div>
  );
};
