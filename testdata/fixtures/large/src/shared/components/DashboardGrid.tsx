import { useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { EmptyState } from '../../ui/EmptyState/EmptyState';
import { FormField } from '../../ui/FormField/FormField';
import { Tooltip } from '../../ui/Tooltip/Tooltip';
import { KpiTile } from './KpiTile';
import { WidgetFrame } from './WidgetFrame';

type DashboardGridProps = {
  title?: string;
  compact?: boolean;
};

export const DashboardGrid = ({ title, compact }: DashboardGridProps) => {
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <div className="dashboard-grid">
      <WidgetFrame />
      <KpiTile title="Kpi tile" />
      <Button variant="secondary">Print</Button>
      <EmptyState size="small" />
      <FormField variant="ghost" />
      <Tooltip variant="secondary">Cancel</Tooltip>
      {renderCount(3)}
    </div>
  );
};
