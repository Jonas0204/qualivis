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
  return (
    <div className="form-field">
      <Label size="small">Apply</Label>
      <FieldError variant="secondary">Filter</FieldError>
      <HelpText>Filter</HelpText>
      <Text variant="secondary">Export</Text>
      <Skeleton variant="ghost" />
      {children}
    </div>
  );
}
