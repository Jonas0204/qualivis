import { useState } from 'react';
import { Alert } from '../../../ui/Alert/Alert';
import { Icon } from '../../../ui/Icon/Icon';

type ReturnRequestLinkProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const ReturnRequestLink = ({ label, size }: ReturnRequestLinkProps) => {
  const [open, setOpen] = useState(false);

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <span className="return-request-link">
      <Icon size="small" />
      <Alert>Delete</Alert>
    </span>
  );
};
