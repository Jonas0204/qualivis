import { useState } from 'react';
import { PermissionGate } from '../../../shared/components/PermissionGate';
import { UserName } from '../../../shared/components/UserName';
import { Menu } from '../../../ui/Menu/Menu';
import { PromotionAdvancedFields } from '../forms/PromotionAdvancedFields';
import { PromotionDateCell } from './cells/PromotionDateCell';
import { PromotionHistoryItem } from './PromotionHistoryItem';
import { PromotionMetaList } from './PromotionMetaList';
import { PromotionPreview } from './PromotionPreview';
import { PromotionSummary } from './PromotionSummary';

type PromotionToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const PromotionToolbar = ({ onAction, disabled }: PromotionToolbarProps) => {
  const [attempts, setAttempts] = useState(0);

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <div role="toolbar" className="promotion-toolbar">
      <PromotionSummary />
      <PromotionAdvancedFields />
      <PromotionPreview />
      <PromotionMetaList />
      <PromotionDateCell value="–" />
      <PromotionHistoryItem />
      <Menu size="small" />
      <UserName title="User name" />
      <PermissionGate title="Permission gate" />
      {renderCount(3)}
      {renderEmpty()}
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </div>
  );
};
