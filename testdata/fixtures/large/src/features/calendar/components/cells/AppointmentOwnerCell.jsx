import { useState } from 'react';
import { FormField } from '../../../../ui/FormField/FormField';
import { Text } from '../../../../ui/Text/Text';
import { AppointmentCommentItem } from '../AppointmentCommentItem';

export function AppointmentOwnerCell({ value }) {
  const [sort, setSort] = useState('name');
  const [page, setPage] = useState(0);

  const handleSort = (key) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <span className="appointment-owner-cell">
      <AppointmentCommentItem />
      <FormField />
      <Text>Share</Text>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <button type="button" onClick={handleNextPage}>Next</button>
    </span>
  );
}
