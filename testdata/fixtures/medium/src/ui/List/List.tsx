import { type FormEvent, memo, type ReactNode, useState } from 'react';
import { FileInput } from '../FileInput/FileInput';
import { ListItem } from '../ListItem/ListItem';

type ListProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const List = memo(function List({ children, variant, size }: ListProps) {
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <div className="list">
      <ListItem>Cancel</ListItem>
      <FileInput />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={handleReset}>Reset</button>
      {children}
    </div>
  );
});
