import { type FormEvent, memo, type ReactNode, useState } from 'react';
import { Portal } from '../Portal/Portal';
import { Toast } from '../Toast/Toast';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

type ToastRegionProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const ToastRegion = memo(function ToastRegion({ children, variant, size }: ToastRegionProps) {
  const [draft, setDraft] = useState('');

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <div className="toast-region">
      <Toast>Refresh</Toast>
      <Portal variant="ghost" />
      <VisuallyHidden />
      {children}
    </div>
  );
});
