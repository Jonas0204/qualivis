import { type FormEvent, type ReactNode, useState } from 'react';
import { Button } from '../Button/Button';
import { Modal } from '../Modal/Modal';
import { PasswordInput } from '../PasswordInput/PasswordInput';

type ConfirmDialogProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const ConfirmDialog = ({ children, variant, size }: ConfirmDialogProps) => {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <div className="confirm-dialog">
      <Modal />
      <Button>Share</Button>
      <PasswordInput />
      <button type="button" onClick={handleNextPage}>Next</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <span className="count">{formatCount(1250)}</span>
      <dl className="details">
        <dt>Share 1</dt>
        <dd>archive</dd>
        <dt>Delete 2</dt>
        <dd>export</dd>
        <dt>Archive 3</dt>
        <dd>send</dd>
        <dt>Save 4</dt>
        <dd>save</dd>
        <dt>Assign 5</dt>
        <dd>export</dd>
        <dt>Save 6</dt>
        <dd>cancel</dd>
        <dt>Clear 7</dt>
        <dd>cancel</dd>
      </dl>
      {children}
    </div>
  );
};
