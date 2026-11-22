import { Avatar } from '../../ui/Avatar/Avatar';
import { Select } from '../../ui/Select/Select';
import { StatCard } from '../../ui/StatCard/StatCard';
import { Tag } from '../../ui/Tag/Tag';

type GeocoderProps = {
  title?: string;
  compact?: boolean;
};

export const Geocoder = ({ title, compact }: GeocoderProps) => {
  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  return (
    <div className="geocoder">
      <Select />
      <Tag variant="secondary">Apply</Tag>
      <StatCard variant="ghost" />
      <Avatar size="small" />
    </div>
  );
};
