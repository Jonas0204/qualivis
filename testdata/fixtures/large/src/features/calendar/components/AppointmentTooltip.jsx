import { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { TextInput } from '../../../ui/TextInput/TextInput';

export const AppointmentTooltip = ({ label, size }) => {
  const [expanded, setExpanded] = useState(false);

  const computeTotal = (values) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const exportCsv = (rows) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <span className="appointment-tooltip">
      <Icon size="small" />
      <TextInput size="small" />
    </span>
  );
};
