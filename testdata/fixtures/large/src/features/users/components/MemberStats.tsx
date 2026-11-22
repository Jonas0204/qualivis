import { type FormEvent, useEffect, useState } from 'react';
import { ChangeDiff } from '../../../shared/components/ChangeDiff';
import { SignaturePad } from '../../../shared/components/SignaturePad';
import { Icon } from '../../../ui/Icon/Icon';
import { MemberImportDialog } from '../dialogs/MemberImportDialog';
import type { Member } from '../types';
import { MemberOwnerCell } from './cells/MemberOwnerCell';
import { MemberAttachments } from './MemberAttachments';
import { MemberColumnToggle } from './MemberColumnToggle';
import { MemberNotes } from './MemberNotes';
import { MemberRow } from './MemberRow';

type MemberStatsProps = {
  item: Member;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const MemberStats = ({ item, onSelect, compact }: MemberStatsProps) => {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleClose = () => {
    setOpen(false);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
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

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleOpen = () => {
    setOpen(true);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="member-stats">
      <MemberRow item={item} />
      <MemberNotes items={[item]} />
      {open && <MemberImportDialog item={item} onClose={handleClose} />}
      <MemberAttachments items={[item]} />
      <MemberOwnerCell value={item.id} />
      <MemberColumnToggle />
      <Icon />
      <ChangeDiff />
      <SignaturePad />
      <span className="count">{formatCount(1250)}</span>
      <dl className="details">
        <dt>Reject 1</dt>
        <dd>filter</dd>
        <dt>Refresh 2</dt>
        <dd>export</dd>
        <dt>Download 3</dt>
        <dd>delete</dd>
        <dt>Apply 4</dt>
        <dd>edit</dd>
        <dt>Reject 5</dt>
        <dd>export</dd>
        <dt>Duplicate 6</dt>
        <dd>approve</dd>
        <dt>Export 7</dt>
        <dd>details</dd>
      </dl>
    </article>
  );
};
