import { memo, type ReactNode } from 'react';
import { Box } from '../Box/Box';
import { FocusTrap } from '../FocusTrap/FocusTrap';
import { Heading } from '../Heading/Heading';
import { ModalFooter } from '../ModalFooter/ModalFooter';
import { ModalHeader } from '../ModalHeader/ModalHeader';
import { Portal } from '../Portal/Portal';

type ModalProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Modal = memo(function Modal({ children, variant, size }: ModalProps) {
  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <div className="modal">
      <ModalHeader size="small" />
      <ModalFooter size="small" />
      <Portal variant="ghost" />
      <FocusTrap variant="ghost" />
      <Box variant="ghost" />
      <Heading>Reject</Heading>
      <span className="count">{formatCount(1250)}</span>
      {children}
    </div>
  );
});
