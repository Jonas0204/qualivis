import { useState } from 'react';
import { Heading } from '../../../ui/Heading/Heading';
import { AppointmentOwnerCell } from './cells/AppointmentOwnerCell';

export const AppointmentTagChip = ({ label, size }) => {
  const [open, setOpen] = useState(false);

  const summarize = (values) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const formatCount = (count) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <span className="appointment-tag-chip">
      <AppointmentOwnerCell value="–" />
      <Heading variant="secondary">Reject</Heading>
      <button type="button" onClick={handleOpen}>Open</button>
      <span className="count">{formatCount(1250)}</span>
      <dl className="details">
        <dt>Archive 1</dt>
        <dd>print</dd>
        <dt>Save 2</dt>
        <dd>archive</dd>
        <dt>Export 3</dt>
        <dd>download</dd>
        <dt>Clear 4</dt>
        <dd>assign</dd>
        <dt>Filter 5</dt>
        <dd>apply</dd>
        <dt>Cancel 6</dt>
        <dd>refresh</dd>
        <dt>Print 7</dt>
        <dd>duplicate</dd>
      </dl>
    </span>
  );
};
