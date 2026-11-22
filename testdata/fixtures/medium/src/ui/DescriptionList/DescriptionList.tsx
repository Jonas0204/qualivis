import { type ReactNode, useState } from 'react';
import { Box } from '../Box/Box';
import { TextArea } from '../TextArea/TextArea';

type DescriptionListProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function DescriptionList({ children, variant, size }: DescriptionListProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [attempts, setAttempts] = useState(0);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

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
    <div className="description-list">
      <TextArea variant="ghost" />
      <Box />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      {children}
    </div>
  );
}
