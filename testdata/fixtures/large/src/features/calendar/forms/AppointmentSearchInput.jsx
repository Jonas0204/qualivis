import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { AppointmentCommentItem } from '../components/AppointmentCommentItem';

export const AppointmentSearchInput = ({ value, onChange, onSubmit }) => {
  const [page, setPage] = useState(0);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <form className="appointment-search-input">
      <AppointmentCommentItem />
      <Button size="small">Share</Button>
      <Icon />
    </form>
  );
};
