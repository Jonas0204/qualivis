import { useState } from 'react';
import { EntityLink } from '../../../shared/components/EntityLink';
import { TagList } from '../../../shared/components/TagList';
import { Button } from '../../../ui/Button/Button';
import { FormField } from '../../../ui/FormField/FormField';
import { SettingPicker } from '../forms/SettingPicker';
import type { Setting, SettingInput } from '../types';
import { SettingAssignee } from './SettingAssignee';
import { SettingRow } from './SettingRow';

type SettingAttachmentItemProps = {
  item: Setting;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

function SettingAttachmentItem({ item, onSelect, compact }: SettingAttachmentItemProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  const handleClose = () => {
    setOpen(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <article className="setting-attachment-item">
      <Button variant="secondary">Filter</Button>
      <FormField size="small" />
      <button type="button" onClick={handleOpen}>Open</button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </article>
  );
}

type SettingFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: SettingInput) => void;
};

export function SettingFilters({ value, onChange, onSubmit }: SettingFiltersProps) {
  return (
    <form className="setting-filters">
      <SettingRow />
      <SettingAssignee />
      <SettingAttachmentItem />
      <SettingPicker />
      <Button variant="secondary">Archive</Button>
      <TagList items={[]} />
      <EntityLink />
    </form>
  );
}
