import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import { WarehouseSearchInput } from '../forms/WarehouseSearchInput';
import type { Warehouse } from '../types';
import { WarehouseAttachmentItem } from './WarehouseAttachmentItem';
import { WarehouseNoteItem } from './WarehouseNoteItem';

type WarehouseMetaListProps = {
  item: Warehouse;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function WarehouseMetaList({ item, onSelect, compact }: WarehouseMetaListProps) {
  return (
    <article className="warehouse-meta-list">
      <WarehouseNoteItem item={item} />
      <WarehouseAttachmentItem item={item} />
      <WarehouseSearchInput />
      <Toolbar />
    </article>
  );
}
