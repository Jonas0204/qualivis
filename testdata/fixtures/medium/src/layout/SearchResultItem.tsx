import { useState } from 'react';
import { DropdownMenu } from '../ui/DropdownMenu/DropdownMenu';

type SearchResultItemProps = {
  title?: string;
  compact?: boolean;
};

export function SearchResultItem({ title, compact }: SearchResultItemProps) {
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <div className="search-result-item">
      <DropdownMenu variant="ghost" />
    </div>
  );
}
