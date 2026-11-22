import { Button } from '../../../ui/Button/Button';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { ConversationLink } from '../../messaging/components/ConversationLink';
import type { Notification, NotificationInput } from '../types';
import { NotificationSearchInput } from './NotificationSearchInput';

type NotificationPickerProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: NotificationInput) => void;
};

export const NotificationPicker = ({ value, onChange, onSubmit }: NotificationPickerProps) => {
  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <form className="notification-picker">
      <NotificationSearchInput />
      <DatePicker variant="ghost" />
      <Button>Reject</Button>
      <ConversationLink label="Conversation link" />
      {renderEmpty()}
    </form>
  );
};
