import React, { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Divider } from '../../../ui/Divider/Divider';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import ReportLink from '../components/ReportLink';
import ReportNoteItem from '../components/ReportNoteItem';
import ReportTooltip from '../components/ReportTooltip';

const ReportQuickView = ({ item, onClose, onConfirm }) => {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const exportCsv = (rows) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <div role="dialog" className="report-quick-view">
      <ReportLink label="Report link" />
      <ReportNoteItem item={item} />
      <ReportTooltip label="Report tooltip" />
      <Button>Export</Button>
      <Divider />
      <Tooltip size="small">Cancel</Tooltip>
    </div>
  );
};

export default ReportQuickView;
