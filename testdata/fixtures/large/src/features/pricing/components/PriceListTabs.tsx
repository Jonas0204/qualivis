import { type ChangeEvent, useState } from 'react';
import { Alert } from '../../../ui/Alert/Alert';
import { Link } from '../../../ui/Link/Link';
import { PromotionQuickView } from '../../promotions/dialogs/PromotionQuickView';
import { PriceListCard } from './PriceListCard';
import { PriceListEmptyState } from './PriceListEmptyState';
import { PriceListHistory } from './PriceListHistory';

type PriceListTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const PriceListTabs = ({ onAction, disabled }: PriceListTabsProps) => {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="price-list-tabs">
      <PriceListHistory items={[]} />
      <PriceListCard />
      <PriceListEmptyState label="Price list empty state" />
      <Link>Send</Link>
      <Alert variant="secondary">Import</Alert>
      {open && <PromotionQuickView onClose={handleClose} />}
      <input value={draft} onChange={handleDraftChange} />
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
