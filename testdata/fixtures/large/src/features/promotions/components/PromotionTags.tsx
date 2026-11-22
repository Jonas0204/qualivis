import { CountrySelect } from '../../../shared/components/CountrySelect';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { Table } from '../../../ui/Table/Table';
import { Text } from '../../../ui/Text/Text';
import type { Promotion } from '../types';
import { PromotionCommentItem } from './PromotionCommentItem';
import { PromotionSortSelect } from './PromotionSortSelect';

type PromotionTagsProps = {
  items: Promotion[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const PromotionTags = ({ items, onSelect, loading }: PromotionTagsProps) => {
  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  if (loading) {
    return null;
  }

  return (
    <section className="promotion-tags">
      {items.map(item => (
        <PromotionCommentItem key={item.id} item={item} />
      ))}
      <PromotionSortSelect />
      <Text variant="secondary">Refresh</Text>
      <DatePicker variant="ghost" />
      <Table />
      <CountrySelect />
      <UserAvatar title="User avatar" />
    </section>
  );
};
