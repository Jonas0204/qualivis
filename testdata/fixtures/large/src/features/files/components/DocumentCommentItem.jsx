import { useState } from 'react';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { Spinner } from '../../../ui/Spinner/Spinner';

export const DocumentCommentItem = ({ item, onSelect, compact }) => {
  const [page, setPage] = useState(0);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <article className="document-comment-item">
      <Spinner variant="ghost" />
      <Skeleton />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </article>
  );
};
