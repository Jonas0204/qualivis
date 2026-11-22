import { useState } from 'react';
import { Heading } from '../../../ui/Heading/Heading';

type TeamStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function TeamStatusBadge({ label, size }: TeamStatusBadgeProps) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [page, setPage] = useState(0);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <span className="team-status-badge">
      <Heading variant="secondary">Apply</Heading>
      <button type="button" onClick={handleOpen}>Open</button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" onClick={handleNextPage}>Next</button>
      <dl className="details">
        <dt>Delete 1</dt>
        <dd>clear</dd>
        <dt>Duplicate 2</dt>
        <dd>approve</dd>
        <dt>Share 3</dt>
        <dd>export</dd>
        <dt>Save 4</dt>
        <dd>archive</dd>
        <dt>Filter 5</dt>
        <dd>duplicate</dd>
        <dt>Delete 6</dt>
        <dd>cancel</dd>
        <dt>Import 7</dt>
        <dd>import</dd>
      </dl>
    </span>
  );
}
