import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { AppointmentAttachmentItem } from './AppointmentAttachmentItem';
import { AppointmentPriorityIcon } from './AppointmentPriorityIcon';
import { AppointmentTagChip } from './AppointmentTagChip';

export function AppointmentTags({ items, onSelect, loading }) {
  const [draft, setDraft] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  if (loading) {
    return null;
  }

  return (
    <section className="appointment-tags">
      <AppointmentTagChip label="Appointment tag chip" />
      {items.map(item => (
        <AppointmentAttachmentItem key={item.id} item={item} />
      ))}
      <AppointmentPriorityIcon label="Appointment priority icon" />
      <KeyValueList variant="ghost" />
      <Button size="small">Archive</Button>
      <Spinner variant="ghost" />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </section>
  );
}
