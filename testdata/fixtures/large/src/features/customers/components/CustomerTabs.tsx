import { WidgetFrame } from '../../../shared/components/WidgetFrame';
import { Alert } from '../../../ui/Alert/Alert';
import { Button } from '../../../ui/Button/Button';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { CustomerChartPanel } from './CustomerChartPanel';
import { CustomerNoteItem } from './CustomerNoteItem';

type CustomerTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const CustomerTabs = ({ onAction, disabled }: CustomerTabsProps) => {
  return (
    <div role="toolbar" className="customer-tabs">
      <CustomerChartPanel />
      <CustomerNoteItem />
      <Button>Delete</Button>
      <Alert variant="secondary">Refresh</Alert>
      <Pagination size="small" />
      <WidgetFrame />
    </div>
  );
};
