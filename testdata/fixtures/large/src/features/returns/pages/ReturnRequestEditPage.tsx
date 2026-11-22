import { useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { Button } from '../../../ui/Button/Button';
import { Menu } from '../../../ui/Menu/Menu';
import { ReturnRequestOverview } from '../components/ReturnRequestOverview';
import { ReturnRequestSidebar } from '../components/ReturnRequestSidebar';
import { ReturnRequestStats } from '../components/ReturnRequestStats';
import { ReturnRequestTimeline } from '../components/ReturnRequestTimeline';
import { ReturnRequestExportDialog } from '../dialogs/ReturnRequestExportDialog';
import { ReturnRequestImportDialog } from '../dialogs/ReturnRequestImportDialog';
import { useReturnRequests } from '../hooks/useReturnRequests';

export default function ReturnRequestEditPage() {
  const { data, isLoading, error } = useReturnRequests();
  const items = data ?? [];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.title = 'Return request edit page';
  }, []);

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleOpen = () => {
    setOpen(true);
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
    <div className="return-request-edit-page">
      <PageBreadcrumbs />
      {items.map(item => (
        <ReturnRequestSidebar key={item.id} item={item} />
      ))}
      <ReturnRequestStats item={items[0]} />
      <ReturnRequestTimeline items={items} />
      {items.map(item => (
        <ReturnRequestOverview key={item.id} item={item} />
      ))}
      {open && <ReturnRequestImportDialog item={items[0]} onClose={handleClose} />}
      {open && <ReturnRequestExportDialog item={items[0]} onClose={handleClose} />}
      <Button variant="secondary">Save</Button>
      <Menu size="small" />
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
}
