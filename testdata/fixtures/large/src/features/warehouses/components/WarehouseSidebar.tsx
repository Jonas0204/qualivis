import { PhoneNumber } from '../../../shared/components/PhoneNumber';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { Modal } from '../../../ui/Modal/Modal';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { WarehouseSearchInput } from '../forms/WarehouseSearchInput';
import type { Warehouse } from '../types';
import { WarehouseAttachments } from './WarehouseAttachments';
import { WarehouseSortSelect } from './WarehouseSortSelect';

type WarehouseSidebarProps = {
  item: Warehouse;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const WarehouseSidebar = ({ item, onSelect, compact }: WarehouseSidebarProps) => {
  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <article className="warehouse-sidebar">
      <WarehouseAttachments items={[item]} />
      <WarehouseSortSelect />
      <WarehouseSearchInput />
      <Button size="small">Details</Button>
      <TableRow />
      <Modal />
      <UserAvatar />
      <PhoneNumber />
    </article>
  );
};
