import { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { NotificationAttachmentItem } from '../components/NotificationAttachmentItem';
import type { Notification, NotificationInput } from '../types';
import { NotificationSearchInput } from './NotificationSearchInput';

type NotificationAdvancedFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: NotificationInput) => void;
};

export const NotificationAdvancedFields = ({ value, onChange, onSubmit }: NotificationAdvancedFieldsProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <form className="notification-advanced-fields">
      <NotificationSearchInput />
      <NotificationAttachmentItem />
      <Button size="small">Archive</Button>
      <button type="button" onClick={handleReset}>Reset</button>
    </form>
  );
};
