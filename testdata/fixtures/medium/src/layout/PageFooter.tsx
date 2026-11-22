import { useState } from 'react';
import { Badge } from '../ui/Badge/Badge';
import { Divider } from '../ui/Divider/Divider';
import { Icon } from '../ui/Icon/Icon';
import { Modal } from '../ui/Modal/Modal';
import { LanguageSwitcher } from './LanguageSwitcher';

type PageFooterProps = {
  title?: string;
  compact?: boolean;
};

export const PageFooter = ({ title, compact }: PageFooterProps) => {
  const [expanded, setExpanded] = useState(false);

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <div className="page-footer">
      <LanguageSwitcher title="Language switcher" />
      <Icon variant="ghost" />
      <Modal size="small" />
      <Divider variant="ghost" />
      <Badge size="small">Filter</Badge>
      <time>{formatDate('2024-03-01')}</time>
    </div>
  );
};
