import { useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { MemberDetailHeader } from '../components/MemberDetailHeader';
import { MemberFilters } from '../components/MemberFilters';
import { MemberTable } from '../components/MemberTable';
import { useMembers } from '../hooks/useMembers';

export default function CreateMemberPage() {
  const { data, isLoading, error } = useMembers();
  const items = data ?? [];
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="create-member-page">
      <PageContent>
        <PageBreadcrumbs title="Page breadcrumbs" />
        <MemberFilters />
        {items.map(item => (
          <MemberDetailHeader key={item.id} item={item} />
        ))}
        <MemberTable items={items} />
        <Button>Send</Button>
        <Icon variant="ghost" />
        <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      </PageContent>
    </div>
  );
}
