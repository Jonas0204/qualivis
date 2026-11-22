import { useState } from 'react';
import { IconButton } from '../../ui/IconButton/IconButton';
import { Stack } from '../../ui/Stack/Stack';
import { UserAvatar } from './UserAvatar';

type FileDropzoneProps = {
  title?: string;
  compact?: boolean;
};

export const FileDropzone = ({ title, compact }: FileDropzoneProps) => {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <div className="file-dropzone">
      <UserAvatar />
      <IconButton variant="ghost" />
      <Stack />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </div>
  );
};
