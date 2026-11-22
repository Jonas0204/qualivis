import { Avatar } from '../../ui/Avatar/Avatar';
import { Select } from '../../ui/Select/Select';
import { StatCard } from '../../ui/StatCard/StatCard';
import { Tag } from '../../ui/Tag/Tag';

type GeocoderProps = {
  title?: string;
  compact?: boolean;
};

export const Geocoder = ({ title, compact }: GeocoderProps) => {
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

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <div className="geocoder">
      <Select variant="ghost" />
      <Tag variant="secondary">Save</Tag>
      <StatCard variant="ghost" />
      <Avatar />
      <span className={'dot dot-' + pickColor('open')} />
      <time>{formatDate('2024-03-01')}</time>
    </div>
  );
};
