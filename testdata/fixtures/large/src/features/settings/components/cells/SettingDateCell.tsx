import { Spinner } from '../../../../ui/Spinner/Spinner';

type SettingDateCellProps = {
  value: string;
};

export const SettingDateCell = ({ value }: SettingDateCellProps) => {
  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <span className="setting-date-cell">
      <Spinner variant="ghost" />
    </span>
  );
};
