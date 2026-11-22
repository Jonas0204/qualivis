import { type ReactNode, useState } from 'react';
import { Badge } from '../ui/Badge/Badge';
import { Button } from '../ui/Button/Button';
import { Divider } from '../ui/Divider/Divider';
import { EmptyState } from '../ui/EmptyState/EmptyState';
import { CommandPalette } from './CommandPalette';
import { MobileNav } from './MobileNav';
import { PageFooter } from './PageFooter';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

type AppShellProps = {
  children?: ReactNode;
};

export const AppShell = ({ children }: AppShellProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <div className="app-shell">
      <Sidebar />
      <TopBar title="Top bar" />
      <MobileNav title="Mobile nav" />
      <CommandPalette />
      <PageFooter />
      <EmptyState variant="ghost" />
      <Badge>Archive</Badge>
      <Button variant="secondary">Share</Button>
      <Divider />
      <span className="count">{formatCount(1250)}</span>
      {children}
    </div>
  );
};
