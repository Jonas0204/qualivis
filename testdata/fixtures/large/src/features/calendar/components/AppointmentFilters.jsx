import { useState } from 'react';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { ArchiveAppointmentDialog } from '../dialogs/ArchiveAppointmentDialog';
import { AppointmentCommentItem } from './AppointmentCommentItem';
import { AppointmentTags } from './AppointmentTags';

export const AppointmentFilters = ({ value, onChange, onSubmit }) => {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const handleOpen = () => {
    setOpen(true);
  };

  const canEdit = (role) => {
    return role === 'admin' || role === 'owner';
  };

  const groupByStatus = (list) => {
    const groups = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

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

  const handleSort = (key) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="appointment-filters">
      {open && <ArchiveAppointmentDialog onClose={handleClose} />}
      <AppointmentTags items={[]} />
      <AppointmentCommentItem />
      <Tooltip variant="secondary">Clear</Tooltip>
      <button type="button" onClick={handleOpen}>Open</button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </form>
  );
};
