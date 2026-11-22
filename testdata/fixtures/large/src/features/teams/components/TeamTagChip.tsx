import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Inline } from '../../../ui/Inline/Inline';
import { MemberLink } from '../../users/components/MemberLink';

type TeamTagChipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function TeamTagChip({ label, size }: TeamTagChipProps) {
  const [open, setOpen] = useState(false);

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

  const handleClose = () => {
    setOpen(false);
  };

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  return (
    <span className="team-tag-chip">
      <Badge variant="secondary">Archive</Badge>
      <Inline />
      <MemberLink label="Member link" />
    </span>
  );
}
