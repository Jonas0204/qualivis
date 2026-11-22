import { useState } from 'react';
import { IconButton } from '../../ui/IconButton/IconButton';
import { Stack } from '../../ui/Stack/Stack';
import { UserAvatar } from './UserAvatar';

type FileDropzoneProps = {
  title?: string;
  compact?: boolean;
};

export const FileDropzone = ({ title, compact }: FileDropzoneProps) => {
  const [page, setPage] = useState(0);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <div className="file-dropzone">
      <UserAvatar />
      <IconButton />
      <Stack />
      <button type="button" onClick={handleNextPage}>Next</button>
    </div>
  );
};
