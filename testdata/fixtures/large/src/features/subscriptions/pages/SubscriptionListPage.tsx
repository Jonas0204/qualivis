import { useState } from 'react';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { DateLabel } from '../../../shared/components/DateLabel';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { SubscriptionOverview } from '../components/SubscriptionOverview';
import { SubscriptionTags } from '../components/SubscriptionTags';
import { SubscriptionToolbar } from '../components/SubscriptionToolbar';
import { useSubscriptions } from '../hooks/useSubscriptions';

export default function SubscriptionListPage() {
  const { data, isLoading, error } = useSubscriptions();
  const items = data ?? [];
  const [open, setOpen] = useState(false);

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="subscription-list-page">
      <PageContent>
        <PageHeader />
        {items.map(item => (
          <SubscriptionOverview key={item.id} item={item} />
        ))}
        <SubscriptionToolbar />
        <SubscriptionTags items={items} />
        <Button>Send</Button>
        <Badge size="small">Delete</Badge>
        <Spinner />
        <DateLabel title="Date label" />
      </PageContent>
    </div>
  );
}
