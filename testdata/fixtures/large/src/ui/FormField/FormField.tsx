import { type ReactNode } from 'react';
import { FieldError } from '../FieldError/FieldError';
import { HelpText } from '../HelpText/HelpText';
import { Label } from '../Label/Label';
import { Skeleton } from '../Skeleton/Skeleton';
import { Text } from '../Text/Text';

type FormFieldProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function FormField({ children, variant, size }: FormFieldProps) {
  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <div className="form-field">
      <Label size="small">Download</Label>
      <FieldError variant="secondary">Send</FieldError>
      <HelpText>Filter</HelpText>
      <Text size="small">Import</Text>
      <Skeleton variant="ghost" />
      {children}
    </div>
  );
}
