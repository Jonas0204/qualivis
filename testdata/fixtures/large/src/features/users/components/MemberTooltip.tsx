import { memo, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Text } from '../../../ui/Text/Text';

type MemberTooltipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const MemberTooltip = memo(function MemberTooltip({ label, size }: MemberTooltipProps) {
  const [query, setQuery] = useState('');

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <span className="member-tooltip">
      <Button>Import</Button>
      <Text variant="secondary">Save</Text>
    </span>
  );
});
