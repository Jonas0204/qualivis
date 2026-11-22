import { useState } from 'react';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { Heading } from '../../../ui/Heading/Heading';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { AppointmentCommentItem } from '../components/AppointmentCommentItem';
import { AppointmentPriorityIcon } from '../components/AppointmentPriorityIcon';
import { AppointmentSearchInput } from '../forms/AppointmentSearchInput';

export function ArchiveAppointmentDialog({ item, onClose, onConfirm }) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <div role="dialog" className="archive-appointment-dialog">
      <AppointmentCommentItem item={item} />
      <AppointmentSearchInput />
      <AppointmentPriorityIcon label="Appointment priority icon" />
      <DropdownMenu size="small" />
      <Heading size="small">Delete</Heading>
      <Tooltip>Approve</Tooltip>
    </div>
  );
}
