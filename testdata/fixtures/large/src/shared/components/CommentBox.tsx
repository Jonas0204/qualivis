import { useState } from 'react';
import { Modal } from '../../ui/Modal/Modal';
import { RichTextEditor } from './RichTextEditor';
import { UserAvatar } from './UserAvatar';

type CommentBoxProps = {
  title?: string;
  compact?: boolean;
};

export function CommentBox({ title, compact }: CommentBoxProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <div className="comment-box">
      <RichTextEditor title="Rich text editor" />
      <UserAvatar />
      <Modal variant="ghost" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </div>
  );
}
