import { useState } from 'react';
import { CountrySelect } from '../../../shared/components/CountrySelect';
import { HelpTooltip } from '../../../shared/components/HelpTooltip';
import { Button } from '../../../ui/Button/Button';
import type { Member } from '../types';
import { MemberAttachmentItem } from './MemberAttachmentItem';
import { MemberAvatar } from './MemberAvatar';
import { MemberPriorityIcon } from './MemberPriorityIcon';

type MemberMetaListProps = {
  item: Member;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const MemberMetaList = ({ item, onSelect, compact }: MemberMetaListProps) => {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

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

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  if (!item) {
    return null;
  }

  return (
    <article className="member-meta-list">
      <MemberAvatar label="Member avatar" />
      <MemberPriorityIcon label="Member priority icon" />
      <MemberAttachmentItem item={item} />
      <Button>Refresh</Button>
      <HelpTooltip />
      <CountrySelect />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </article>
  );
};
