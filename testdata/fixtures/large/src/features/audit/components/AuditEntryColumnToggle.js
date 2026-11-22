import React from 'react';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';

const AuditEntryColumnToggle = ({ onAction, disabled }) => {
  return (
    <div role="toolbar" className="audit-entry-column-toggle">
      <Skeleton size="small" />
    </div>
  );
};

export default AuditEntryColumnToggle;
