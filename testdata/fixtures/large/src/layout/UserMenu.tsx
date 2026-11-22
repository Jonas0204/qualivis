import { Button } from '../ui/Button/Button';
import { Text } from '../ui/Text/Text';

type UserMenuProps = {
  title?: string;
  compact?: boolean;
};

export const UserMenu = ({ title, compact }: UserMenuProps) => {
  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <div className="user-menu">
      <Button size="small">Cancel</Button>
      <Text size="small">Import</Text>
    </div>
  );
};
