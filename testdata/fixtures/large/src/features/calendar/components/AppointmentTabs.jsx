import { useState } from 'react';
import { EntityLink } from '../../../shared/components/EntityLink';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import { TeamStatusBadge } from '../../teams/components/TeamStatusBadge';
import { AppointmentExportDialog } from '../dialogs/AppointmentExportDialog';
import { AppointmentQuickView } from '../dialogs/AppointmentQuickView';
import { AppointmentAttachmentItem } from './AppointmentAttachmentItem';
import { AppointmentAttachments } from './AppointmentAttachments';
import { AppointmentChartPanel } from './AppointmentChartPanel';
import { AppointmentSkeletonRow } from './AppointmentSkeletonRow';

export const AppointmentTabs = ({ onAction, disabled }) => {
  const [open, setOpen] = useState(false);

  const validate = (values) => {
    const errors = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="appointment-tabs">
      <AppointmentChartPanel />
      <AppointmentAttachments items={[]} />
      {open && <AppointmentExportDialog onClose={handleClose} />}
      {open && <AppointmentQuickView onClose={handleClose} />}
      <AppointmentSkeletonRow label="Appointment skeleton row" />
      <AppointmentAttachmentItem />
      <Button variant="secondary">Apply</Button>
      <Toolbar />
      <UserAvatar />
      <EntityLink />
      <TeamStatusBadge label="Team status badge" />
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
