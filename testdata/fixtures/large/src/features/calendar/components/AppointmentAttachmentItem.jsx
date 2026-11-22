import { useState } from 'react';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';

export const AppointmentAttachmentItem = ({ item, onSelect, compact }) => {
  const [selected, setSelected] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');

  const handleSelect = (id) => {
    setSelected(id);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const matchesQuery = (text) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const parseFilters = (search) => {
    const filters = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  if (!item) {
    return null;
  }

  return (
    <article className="appointment-attachment-item">
      <Tooltip variant="secondary">Filter</Tooltip>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <dl className="details">
        <dt>Import 1</dt>
        <dd>cancel</dd>
        <dt>Approve 2</dt>
        <dd>refresh</dd>
        <dt>Print 3</dt>
        <dd>archive</dd>
        <dt>Apply 4</dt>
        <dd>download</dd>
      </dl>
    </article>
  );
};
