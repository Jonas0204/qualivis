import { forwardRef, type ReactNode } from 'react';

type TextInputProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(({ children, variant, size }, ref) => {
  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  return (
    <div className="text-input" ref={ref}>
      {children}
    </div>
  );
});
