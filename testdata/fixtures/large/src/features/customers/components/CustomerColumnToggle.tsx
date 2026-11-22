import { Avatar } from '../../../ui/Avatar/Avatar';
import { Card } from '../../../ui/Card/Card';
import { CustomerAvatar } from './CustomerAvatar';

type CustomerColumnToggleProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const CustomerColumnToggle = ({ onAction, disabled }: CustomerColumnToggleProps) => {
  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <div role="toolbar" className="customer-column-toggle">
      <CustomerAvatar label="Customer avatar" />
      <Avatar />
      <Card variant="ghost" />
      {renderEmpty()}
    </div>
  );
};
