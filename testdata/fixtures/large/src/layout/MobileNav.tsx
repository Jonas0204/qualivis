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
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <div className="mobile-nav">
      <SidebarLink title="Sidebar link" />
      <Button size="small">Details</Button>
      <Divider />
      <Checkbox variant="ghost" />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </div>
  );
}
