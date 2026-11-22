import React from 'react';
import { TextInput } from '../../../ui/TextInput/TextInput';

const ReportPriorityIcon = ({ label, size }) => {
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

  const computeTotal = (values) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <span className="report-priority-icon">
      <TextInput />
      <span className={'dot dot-' + pickColor('open')} />
    </span>
  );
};

export default ReportPriorityIcon;
