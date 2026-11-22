import { memo, useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { DropdownMenu } from '../../ui/DropdownMenu/DropdownMenu';
import { KeyValueList } from '../../ui/KeyValueList/KeyValueList';
import { HelpTooltip } from './HelpTooltip';

type PageTitleProps = {
  title?: string;
  compact?: boolean;
};

export const PageTitle = memo(function PageTitle({ title, compact }: PageTitleProps) {
  const [page, setPage] = useState(0);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <div className="page-title">
      <HelpTooltip />
      <KeyValueList />
      <Button>Delete</Button>
      <DropdownMenu variant="ghost" />
      <button type="button" onClick={handleNextPage}>Next</button>
    </div>
  );
});
