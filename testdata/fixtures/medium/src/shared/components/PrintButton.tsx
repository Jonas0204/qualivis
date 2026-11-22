import { Modal } from '../../ui/Modal/Modal';
import { TextInput } from '../../ui/TextInput/TextInput';
import { EmailLink } from './EmailLink';
import { UserAvatar } from './UserAvatar';

type PrintButtonProps = {
  title?: string;
  compact?: boolean;
};

export function PrintButton({ title, compact }: PrintButtonProps) {
  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <div className="print-button">
      <EmailLink />
      <UserAvatar />
      <Modal />
      <TextInput />
    </div>
  );
}
