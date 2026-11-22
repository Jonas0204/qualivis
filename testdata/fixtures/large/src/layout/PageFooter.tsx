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
  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <div className="page-footer">
      <LanguageSwitcher title="Language switcher" />
      <Icon size="small" />
      <Modal />
      <Divider size="small" />
      <Badge variant="secondary">Archive</Badge>
      <span className="count">{formatCount(1250)}</span>
    </div>
  );
};
