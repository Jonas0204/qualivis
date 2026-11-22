import { SortMenu } from '../../../shared/components/SortMenu';
import { Inline } from '../../../ui/Inline/Inline';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import { TextInput } from '../../../ui/TextInput/TextInput';
import { PromotionOwnerCell } from '../components/cells/PromotionOwnerCell';
import { PromotionActionsMenu } from '../components/PromotionActionsMenu';
import { PromotionStatusBadge } from '../components/PromotionStatusBadge';
import type { Promotion, PromotionInput } from '../types';

type PromotionAdvancedFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: PromotionInput) => void;
};

export const PromotionAdvancedFields = ({ value, onChange, onSubmit }: PromotionAdvancedFieldsProps) => {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <form className="promotion-advanced-fields">
      <PromotionOwnerCell value="–" />
      <PromotionStatusBadge label="Promotion status badge" />
      <PromotionActionsMenu />
      <KeyValueList />
      <Inline variant="ghost" />
      <TextInput />
      <SortMenu />
      {renderCount(3)}
    </form>
  );
};
