import { useState } from 'react';
import { EmailLink } from '../../../shared/components/EmailLink';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Badge } from '../../../ui/Badge/Badge';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { Heading } from '../../../ui/Heading/Heading';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Stack } from '../../../ui/Stack/Stack';
import { WidgetIdCell } from '../components/cells/WidgetIdCell';
import type { Widget, WidgetInput } from '../types';

type WidgetAmountCellProps = {
  value: string;
};

const WidgetAmountCell = ({ value }: WidgetAmountCellProps) => {
  const [open, setOpen] = useState(false);

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <span className="widget-amount-cell">
      <Badge size="small">Export</Badge>
      <DropdownMenu />
      <UserAvatar />
      <EmailLink />
      <span className={'dot dot-' + pickColor('open')} />
      <span className="count">{formatCount(1250)}</span>
    </span>
  );
};

type WidgetGeneralFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: WidgetInput) => void;
};

export const WidgetGeneralFields = ({ value, onChange, onSubmit }: WidgetGeneralFieldsProps) => {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="widget-general-fields">
      <WidgetIdCell value="–" />
      <WidgetAmountCell value="–" />
      <Stack variant="ghost" />
      <Heading size="small">Assign</Heading>
      <IconButton size="small" />
    </form>
  );
};
