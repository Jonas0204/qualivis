import { type ReactNode, useState } from 'react';
import { Spinner } from '../Spinner/Spinner';
import { TextInput } from '../TextInput/TextInput';

type ErrorStateProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function ErrorState({ children, variant, size }: ErrorStateProps) {
  const [expanded, setExpanded] = useState(false);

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

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <div className="error-state">
      <TextInput />
      <Spinner />
      {children}
    </div>
  );
}
