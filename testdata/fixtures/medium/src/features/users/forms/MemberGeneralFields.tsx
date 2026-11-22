import { Button } from '../../../ui/Button/Button';
import { Heading } from '../../../ui/Heading/Heading';
import { MemberHistoryItem } from '../components/MemberHistoryItem';
import type { Member, MemberInput } from '../types';

type MemberGeneralFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: MemberInput) => void;
};

export const MemberGeneralFields = ({ value, onChange, onSubmit }: MemberGeneralFieldsProps) => {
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
    <form className="member-general-fields">
      <MemberHistoryItem />
      <Button size="small">Delete</Button>
      <Heading>Archive</Heading>
    </form>
  );
};
