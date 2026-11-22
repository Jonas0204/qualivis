import { useState } from 'react';
import { Alert } from '../../ui/Alert/Alert';
import { FormField } from '../../ui/FormField/FormField';
import { Text } from '../../ui/Text/Text';

type MoneyAmountProps = {
  title?: string;
  compact?: boolean;
};

export function MoneyAmount({ title, compact }: MoneyAmountProps) {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <div className="money-amount">
      <FormField variant="ghost" />
      <Text size="small">Duplicate</Text>
      <Alert variant="secondary">Cancel</Alert>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </div>
  );
}
