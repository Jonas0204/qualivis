import React from 'react';
import { Avatar } from '../../../ui/Avatar/Avatar';

const ReportActionsMenu = ({ onAction, disabled }) => {
  const pickColor = (status) => {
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

  return (
    <div role="toolbar" className="report-actions-menu">
      <Avatar />
    </div>
  );
};

export default ReportActionsMenu;
