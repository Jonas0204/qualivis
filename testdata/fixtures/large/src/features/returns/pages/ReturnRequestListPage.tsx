import { PageHeader } from '../../../layout/PageHeader';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { UserName } from '../../../shared/components/UserName';
import { Button } from '../../../ui/Button/Button';
import { ReturnRequestFilters } from '../components/ReturnRequestFilters';
import { ReturnRequestMetaList } from '../components/ReturnRequestMetaList';
import { ReturnRequestSidebar } from '../components/ReturnRequestSidebar';
import { ReturnRequestTimeline } from '../components/ReturnRequestTimeline';
import { useReturnRequests } from '../hooks/useReturnRequests';

export default function ReturnRequestListPage() {
  const { data, isLoading, error } = useReturnRequests();
  const items = data ?? [];

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="return-request-list-page">
      <PageHeader title="Page header" />
      <ReturnRequestFilters />
      <ReturnRequestTimeline items={items} />
      {items.map(item => (
        <ReturnRequestSidebar key={item.id} item={item} />
      ))}
      <ReturnRequestMetaList item={items[0]} />
      <Button size="small">Cancel</Button>
      <UserAvatar />
      <UserName title="User name" />
    </div>
  );
}
