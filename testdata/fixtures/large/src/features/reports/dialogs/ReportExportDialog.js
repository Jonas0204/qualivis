import React from 'react';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Inline } from '../../../ui/Inline/Inline';
import ReportLink from '../components/ReportLink';

export default function ReportExportDialog({ item, onClose, onConfirm }) {
  return (
    <div role="dialog" className="report-export-dialog">
      <ReportLink label="Report link" />
      <Inline />
      <IconButton variant="ghost" />
    </div>
  );
}
