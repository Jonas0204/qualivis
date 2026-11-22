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
  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  return (
    <div className="modal">
      <ModalHeader size="small" />
      <ModalFooter size="small" />
      <Portal size="small" />
      <FocusTrap variant="ghost" />
      <Box />
      <Heading size="small">Archive</Heading>
      {children}
    </div>
  );
});
