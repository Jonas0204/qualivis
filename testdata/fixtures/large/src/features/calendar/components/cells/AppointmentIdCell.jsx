import { memo, useState } from 'react';
import { Button } from '../../../../ui/Button/Button';
import { FormField } from '../../../../ui/FormField/FormField';
import { AppointmentOwnerCell } from './AppointmentOwnerCell';

export const AppointmentIdCell = memo(function AppointmentIdCell({ value }) {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <span className="appointment-id-cell">
      <AppointmentOwnerCell value="–" />
      <Button>Assign</Button>
      <FormField size="small" />
    </span>
  );
});
