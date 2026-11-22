import React, { useState } from 'react';
import { TeamPicker } from '../../../shared/components/TeamPicker';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { MetricLink } from '../../analytics/components/MetricLink';
import ArchiveReportDialog from '../dialogs/ArchiveReportDialog';
import ReportGeneralFields from '../forms/ReportGeneralFields';
import ReportMetaList from './ReportMetaList';
import ReportSkeletonRow from './ReportSkeletonRow';

const ReportToolbar = ({ onAction, disabled }) => {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const computeTotal = (values) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const formatPercent = (ratio) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const renderCount = (count) => {
    return <span className="badge">{count}</span>;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="report-toolbar">
      <ReportMetaList />
      {open && <ArchiveReportDialog onClose={handleClose} />}
      <ReportGeneralFields />
      <ReportSkeletonRow label="Report skeleton row" />
      <Icon variant="ghost" />
      <Button size="small">Refresh</Button>
      <TeamPicker />
      <MetricLink label="Metric link" />
      {renderCount(3)}
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Download 1</dt>
        <dd>clear</dd>
        <dt>Details 2</dt>
        <dd>share</dd>
        <dt>Assign 3</dt>
        <dd>details</dd>
        <dt>Download 4</dt>
        <dd>download</dd>
      </dl>
    </div>
  );
};

export default ReportToolbar;
