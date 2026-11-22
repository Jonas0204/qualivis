import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Text } from '../../../ui/Text/Text';
import { IntegrationLink } from '../components/IntegrationLink';
import type { Integration, IntegrationInput } from '../types';

type IntegrationAdvancedFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: IntegrationInput) => void;
};

export function IntegrationAdvancedFields({ value, onChange, onSubmit }: IntegrationAdvancedFieldsProps) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <form className="integration-advanced-fields">
      <IntegrationLink label="Integration link" />
      <Button size="small">Apply</Button>
      <Text>Download</Text>
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
}
