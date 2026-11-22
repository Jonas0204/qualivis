import { Modal } from '../../ui/Modal/Modal';
import { TextInput } from '../../ui/TextInput/TextInput';
import { EmailLink } from './EmailLink';
import { UserAvatar } from './UserAvatar';

type PrintButtonProps = {
  title?: string;
  compact?: boolean;
};

export function PrintButton({ title, compact }: PrintButtonProps) {
  return (
    <div className="print-button">
      <EmailLink title="Email link" />
      <UserAvatar />
      <Modal size="small" />
      <TextInput variant="ghost" />
    </div>
  );
}
