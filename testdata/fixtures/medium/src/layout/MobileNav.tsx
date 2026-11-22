import { useState } from 'react';
import { Button } from '../ui/Button/Button';
import { Checkbox } from '../ui/Checkbox/Checkbox';
import { Divider } from '../ui/Divider/Divider';
import { SidebarLink } from './SidebarLink';

type MobileNavProps = {
  title?: string;
  compact?: boolean;
};

export function MobileNav({ title, compact }: MobileNavProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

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

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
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
    <div className="mobile-nav">
      <SidebarLink title="Sidebar link" />
      <Button size="small">Cancel</Button>
      <Divider />
      <Checkbox />
    </div>
  );
}
