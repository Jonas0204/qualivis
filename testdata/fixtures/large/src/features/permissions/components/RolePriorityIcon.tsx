import { Button } from '../../../ui/Button/Button';
import { Menu } from '../../../ui/Menu/Menu';
import { RoleDateCell } from './cells/RoleDateCell';

type RolePriorityIconProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const RolePriorityIcon = ({ label, size }: RolePriorityIconProps) => {
  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <span className="role-priority-icon">
      <RoleDateCell value="–" />
      <Button size="small">Send</Button>
      <Menu />
      {renderEmpty()}
    </span>
  );
};
