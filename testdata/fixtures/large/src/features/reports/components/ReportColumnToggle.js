import React from 'react';
import { Heading } from '../../../ui/Heading/Heading';
import ReportSearchInput from '../forms/ReportSearchInput';

const ReportColumnToggle = ({ onAction, disabled }) => {
  return (
    <div role="toolbar" className="report-column-toggle">
      <ReportSearchInput />
      <Heading variant="secondary">Assign</Heading>
    </div>
  );
};

export default ReportColumnToggle;
