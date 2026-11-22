import { memo } from 'react';
import { Button } from '../../ui/Button/Button';
import { DropdownMenu } from '../../ui/DropdownMenu/DropdownMenu';
import { KeyValueList } from '../../ui/KeyValueList/KeyValueList';
import { HelpTooltip } from './HelpTooltip';

type PageTitleProps = {
  title?: string;
  compact?: boolean;
};

export const PageTitle = memo(function PageTitle({ title, compact }: PageTitleProps) {
  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <div className="page-title">
      <HelpTooltip />
      <KeyValueList size="small" />
      <Button size="small">Cancel</Button>
      <DropdownMenu />
    </div>
  );
});
