import React, { useState } from 'react';
import { RelativeTime } from '../../../shared/components/RelativeTime';
import { Card } from '../../../ui/Card/Card';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';

export default function ReportStatusBadge({ label, size }) {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <span className="report-status-badge">
      <Tooltip size="small">Print</Tooltip>
      <Card variant="ghost" />
      <RelativeTime />
    </span>
  );
}
