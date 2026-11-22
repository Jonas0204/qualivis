import { useState } from 'react';
import { AttachmentList } from '../../../shared/components/AttachmentList';
import { RelativeTime } from '../../../shared/components/RelativeTime';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { Divider } from '../../../ui/Divider/Divider';
import { IntegrationLink } from '../components/IntegrationLink';
import { IntegrationPriorityIcon } from '../components/IntegrationPriorityIcon';
import { IntegrationTagChip } from '../components/IntegrationTagChip';
import type { Integration, IntegrationInput } from '../types';

type IntegrationGeneralFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: IntegrationInput) => void;
};

export function IntegrationGeneralFields({ value, onChange, onSubmit }: IntegrationGeneralFieldsProps) {
  const [page, setPage] = useState(0);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <form className="integration-general-fields">
      <IntegrationTagChip label="Integration tag chip" />
      <IntegrationLink label="Integration link" />
      <IntegrationPriorityIcon label="Integration priority icon" />
      <Divider size="small" />
      <Checkbox size="small" />
      <AttachmentList items={[]} />
      <RelativeTime />
      <button type="button" onClick={handleNextPage}>Next</button>
    </form>
  );
}
