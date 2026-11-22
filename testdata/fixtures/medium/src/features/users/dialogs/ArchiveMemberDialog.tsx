import { type FormEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { MemberColumnToggle } from '../components/MemberColumnToggle';
import { MemberNoteItem } from '../components/MemberNoteItem';
import { MemberSortSelect } from '../components/MemberSortSelect';
import type { Member } from '../types';

type ArchiveMemberDialogProps = {
  item: Member;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const ArchiveMemberDialog = ({ item, onClose, onConfirm }: ArchiveMemberDialogProps) => {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <div role="dialog" className="archive-member-dialog">
      <MemberColumnToggle />
      <MemberNoteItem item={item} />
      <MemberSortSelect />
      <IconButton />
      <Button>Download</Button>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Archive 1</dt>
        <dd>reject</dd>
        <dt>Filter 2</dt>
        <dd>save</dd>
        <dt>Details 3</dt>
        <dd>details</dd>
        <dt>Refresh 4</dt>
        <dd>delete</dd>
        <dt>Reject 5</dt>
        <dd>share</dd>
        <dt>Duplicate 6</dt>
        <dd>details</dd>
        <dt>Reject 7</dt>
        <dd>send</dd>
      </dl>
    </div>
  );
};
